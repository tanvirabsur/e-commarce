import { dataStore } from "./DataStore.js";
import { FULFILLMENT_STATUSES, SHIPPING_RATES, DEFAULT_COMMISSION_PERCENT } from "../config/constants.js";

export class Order {
  static async find(filter = {}) {
    return dataStore.find("orders", filter);
  }

  static async findById(id) {
    return dataStore.findById("orders", id);
  }

  static async findByOrderNumber(orderNumber) {
    return dataStore.findOne("orders", { orderNumber });
  }

  static async findByTrackingNumber(trackingNumber) {
    return dataStore.findOne("orders", { trackingNumber });
  }

  static async create(data) {
    const orderNumber = `EL-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
    const districtKey = (data.district || "other").toLowerCase();
    const rateInfo = SHIPPING_RATES[districtKey] || SHIPPING_RATES.other;
    const shippingCharge = data.shippingCharge !== undefined ? data.shippingCharge : rateInfo.rate;

    const subtotal = data.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const total = subtotal + shippingCharge;
    const commissionPercent = data.commissionRatePercent || DEFAULT_COMMISSION_PERCENT;
    const platformCommission = Math.round((subtotal * commissionPercent) / 100);
    const sellerPayable = subtotal - platformCommission;

    const order = dataStore.create("orders", {
      orderNumber,
      buyerId: data.buyerId || "guest",
      sellerId: data.sellerId,
      sellerName: data.sellerName,
      customerName: data.customerName,
      customerPhone: data.customerPhone,
      deliveryAddress: data.deliveryAddress,
      district: data.district || "dhaka",
      city: data.city || "Dhaka",
      items: data.items,
      subtotal,
      shippingCharge,
      total,
      platformCommission,
      sellerPayable,
      paymentMethod: data.paymentMethod || "cod",
      paymentStatus: data.paymentMethod === "online" ? "paid" : "pending",
      fulfillmentStatus: FULFILLMENT_STATUSES.PENDING_CONFIRMATION,
      trackingNumber: `TRK-${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
      courierProvider: data.courierProvider || "Steadfast",
    });

    // Also record initial Ledger Entry for audit trail
    dataStore.create("ledgerEntries", {
      type: "credit",
      account: "Commission Revenue",
      amount: platformCommission,
      referenceType: "Order",
      referenceId: order.id,
      description: `Platform fee for Order #${orderNumber}`,
    });

    return order;
  }

  static async update(id, data) {
    return dataStore.findByIdAndUpdate("orders", id, data);
  }
}

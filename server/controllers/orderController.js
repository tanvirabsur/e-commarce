import { Order } from "../models/Order.js";
import { dataStore } from "../models/DataStore.js";
import { ApiResponse } from "../views/ApiResponse.js";
import { OrderPresenter } from "../views/ViewPresenters.js";
import { FULFILLMENT_STATUSES } from "../config/constants.js";

export class OrderController {
  static async createOrder(req, res) {
    try {
      const {
        customerName,
        customerPhone,
        deliveryAddress,
        district = "dhaka",
        city = "Dhaka",
        paymentMethod = "cod",
        items = [],
      } = req.body;

      if (!customerName || !customerPhone || !deliveryAddress || items.length === 0) {
        return ApiResponse.badRequest(res, "Customer name, phone, address, and at least 1 item are required.");
      }

      // Verify products exist and group by seller
      const orderItems = [];
      let sellerId = "str_01";
      let sellerName = "Apex Gadgets Lab";

      for (const reqItem of items) {
        const product = dataStore.findById("products", reqItem.productId);
        if (!product) {
          return ApiResponse.badRequest(res, `Product ${reqItem.productId} not found.`);
        }
        if (product.stock < reqItem.quantity) {
          return ApiResponse.badRequest(res, `Insufficient stock for product "${product.name}".`);
        }

        sellerId = product.sellerId;
        sellerName = product.sellerName;

        orderItems.push({
          productId: product.id,
          productName: product.name,
          slug: product.slug,
          imageUrl: product.media?.[0]?.url || "",
          price: product.price,
          quantity: reqItem.quantity || 1,
          sku: product.sku,
        });

        // Deduct inventory
        dataStore.findByIdAndUpdate("products", product.id, {
          stock: product.stock - (reqItem.quantity || 1),
        });
      }

      const order = await Order.create({
        buyerId: req.user?.id || "guest",
        sellerId,
        sellerName,
        customerName,
        customerPhone,
        deliveryAddress,
        district,
        city,
        paymentMethod,
        items: orderItems,
      });

      return ApiResponse.success(res, { order: OrderPresenter.detailView(order) }, "Order placed successfully!", 201);
    } catch (err) {
      return ApiResponse.error(res, "ORDER_CREATION_FAILED", err.message, 500);
    }
  }

  static async getBuyerOrders(req, res) {
    try {
      const buyerId = req.user?.id;
      const orders = dataStore.find("orders", (o) => o.buyerId === buyerId);
      return ApiResponse.success(res, { orders: orders.map((o) => OrderPresenter.detailView(o)) });
    } catch (err) {
      return ApiResponse.error(res, "FETCH_BUYER_ORDERS_FAILED", err.message, 500);
    }
  }

  static async getOrderDetail(req, res) {
    try {
      const { orderNumber } = req.params;
      const order = await Order.findByOrderNumber(orderNumber);

      if (!order) {
        return ApiResponse.notFound(res, "Order not found.");
      }

      return ApiResponse.success(res, { order: OrderPresenter.detailView(order) });
    } catch (err) {
      return ApiResponse.error(res, "FETCH_ORDER_DETAIL_FAILED", err.message, 500);
    }
  }

  static async cancelOrder(req, res) {
    try {
      const { id } = req.params;
      const order = await Order.findById(id);

      if (!order) {
        return ApiResponse.notFound(res, "Order not found.");
      }

      if (order.fulfillmentStatus !== FULFILLMENT_STATUSES.PENDING_CONFIRMATION) {
        return ApiResponse.badRequest(res, "Orders cannot be cancelled once processing or dispatched.");
      }

      const updated = await Order.update(id, {
        fulfillmentStatus: FULFILLMENT_STATUSES.CANCELLED,
      });

      return ApiResponse.success(res, { order: OrderPresenter.detailView(updated) }, "Order cancelled successfully.");
    } catch (err) {
      return ApiResponse.error(res, "CANCEL_ORDER_FAILED", err.message, 500);
    }
  }
}

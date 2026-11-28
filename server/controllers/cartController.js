import { dataStore } from "../models/DataStore.js";
import { ApiResponse } from "../views/ApiResponse.js";
import { SHIPPING_RATES } from "../config/constants.js";

export class CartController {
  static async calculateQuote(req, res) {
    try {
      const { items = [], district = "dhaka" } = req.body;

      let subtotal = 0;
      const validatedItems = [];

      for (const item of items) {
        const product = dataStore.findById("products", item.id || item.productId);
        if (product) {
          const qty = item.qty || item.quantity || 1;
          const lineTotal = product.price * qty;
          subtotal += lineTotal;
          validatedItems.push({
            id: product.id,
            name: product.name,
            price: product.price,
            qty,
            lineTotal,
            inStock: product.stock >= qty,
          });
        }
      }

      const districtKey = district.toLowerCase();
      const rateInfo = SHIPPING_RATES[districtKey] || SHIPPING_RATES.other;
      const isFreeDelivery = subtotal >= rateInfo.freeThreshold;
      const shippingCharge = isFreeDelivery ? 0 : rateInfo.rate;
      const total = subtotal + shippingCharge;

      return ApiResponse.success(res, {
        subtotal,
        shippingCharge,
        isFreeDelivery,
        freeDeliveryThreshold: rateInfo.freeThreshold,
        deliveryZone: rateInfo.name,
        estimatedDeliveryTime: rateInfo.eta,
        total,
        itemCount: validatedItems.length,
        items: validatedItems,
      });
    } catch (err) {
      return ApiResponse.error(res, "CALCULATE_QUOTE_FAILED", err.message, 500);
    }
  }

  static async getShippingRates(req, res) {
    return ApiResponse.success(res, { rates: SHIPPING_RATES });
  }
}

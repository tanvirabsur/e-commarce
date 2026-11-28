import { Order } from "../models/Order.js";
import { dataStore } from "../models/DataStore.js";
import { ApiResponse } from "../views/ApiResponse.js";

export class TrackingController {
  static async trackOrder(req, res) {
    try {
      const { trackingNumber } = req.params;

      // Check by trackingNumber first, then orderNumber
      let order = await Order.findByTrackingNumber(trackingNumber);
      if (!order) {
        order = await Order.findByOrderNumber(trackingNumber);
      }

      if (!order) {
        return ApiResponse.notFound(
          res,
          `No shipment found for tracking number or order ID "${trackingNumber}". Please check the courier slip or SMS.`
        );
      }

      const timeline = [
        {
          step: "Order Confirmed",
          date: order.createdAt,
          done: true,
          description: "Order received and merchant notified.",
        },
        {
          step: "Quality Inspected",
          date: order.createdAt,
          done: true,
          description: "Elyqor verified open-box certification passed.",
        },
        {
          step: "Handed to Courier",
          date: order.dispatchDate || order.createdAt,
          done: ["shipped", "out_for_delivery", "delivered"].includes(order.fulfillmentStatus),
          description: `Dispatched via ${order.courierProvider || "Steadfast Courier"} (Tracking: ${order.trackingNumber})`,
        },
        {
          step: "Out for Delivery",
          date: order.dispatchDate || null,
          done: ["out_for_delivery", "delivered"].includes(order.fulfillmentStatus),
          description: "Rider assigned for destination delivery.",
        },
        {
          step: "Delivered",
          date: order.fulfillmentStatus === "delivered" ? new Date().toISOString() : null,
          done: order.fulfillmentStatus === "delivered",
          description: "Package received and inspected by customer.",
        },
      ];

      return ApiResponse.success(res, {
        orderNumber: order.orderNumber,
        trackingNumber: order.trackingNumber,
        courierProvider: order.courierProvider,
        fulfillmentStatus: order.fulfillmentStatus,
        customerName: order.customerName,
        deliveryAddress: order.deliveryAddress,
        itemsCount: order.items.length,
        items: order.items.map((i) => ({ name: i.productName, qty: i.quantity })),
        timeline,
      });
    } catch (err) {
      return ApiResponse.error(res, "TRACKING_FAILED", err.message, 500);
    }
  }
}

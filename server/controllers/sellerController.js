import { dataStore } from "../models/DataStore.js";
import { Product } from "../models/Product.js";
import { Order } from "../models/Order.js";
import { ApiResponse } from "../views/ApiResponse.js";
import { ProductPresenter, OrderPresenter } from "../views/ViewPresenters.js";
import { APPROVAL_STATUSES, PUBLICATION_STATUSES, FULFILLMENT_STATUSES } from "../config/constants.js";

export class SellerController {
  static async getDashboard(req, res) {
    try {
      const storeId = req.user?.storeId || "str_01";
      const store = dataStore.findById("stores", storeId);
      const products = dataStore.find("products", { sellerId: storeId });
      const orders = dataStore.find("orders", { sellerId: storeId });

      const totalRevenue = orders.reduce((sum, o) => sum + o.subtotal, 0);
      const totalCommission = orders.reduce((sum, o) => sum + o.platformCommission, 0);
      const netPayable = totalRevenue - totalCommission;

      const pendingOrders = orders.filter((o) =>
        [FULFILLMENT_STATUSES.PENDING_CONFIRMATION, FULFILLMENT_STATUSES.CONFIRMED, FULFILLMENT_STATUSES.PROCESSING].includes(
          o.fulfillmentStatus
        )
      ).length;

      return ApiResponse.success(res, {
        storeName: store?.name || "Merchant Store",
        storeSlug: store?.slug || "",
        rating: store?.rating || 4.9,
        stats: {
          totalProducts: products.length,
          totalOrders: orders.length,
          pendingFulfillment: pendingOrders,
          grossSalesBDT: totalRevenue,
          platformCommissionBDT: totalCommission,
          netEarningsBDT: netPayable,
        },
        recentOrders: orders.slice(0, 5).map((o) => OrderPresenter.detailView(o)),
      });
    } catch (err) {
      return ApiResponse.error(res, "SELLER_DASHBOARD_ERROR", err.message, 500);
    }
  }

  static async getProducts(req, res) {
    try {
      const storeId = req.user?.storeId || "str_01";
      const products = dataStore.find("products", { sellerId: storeId });
      return ApiResponse.success(res, { products: products.map((p) => ProductPresenter.publicView(p)) });
    } catch (err) {
      return ApiResponse.error(res, "FETCH_SELLER_PRODUCTS_FAILED", err.message, 500);
    }
  }

  static async createProduct(req, res) {
    try {
      const storeId = req.user?.storeId || "str_01";
      const store = dataStore.findById("stores", storeId);
      const { name, category, categorySlug, price, compareAtPrice, stock, description, features, media, brand } = req.body;

      if (!name || !price || !category) {
        return ApiResponse.badRequest(res, "Product name, price, and category are required.");
      }

      const product = await Product.create({
        sellerId: storeId,
        sellerName: store?.name || "Verified Merchant",
        storeSlug: store?.slug || "artisan-store",
        name,
        category,
        categorySlug: categorySlug || category.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        brand: brand || "Artisan Craft",
        sku: `SKU-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
        price: parseFloat(price),
        compareAtPrice: compareAtPrice ? parseFloat(compareAtPrice) : undefined,
        stock: parseInt(stock, 10) || 10,
        description: description || "",
        features: features || [],
        media: media || [{ id: "med_custom", url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80", alt: name, isPrimary: true }],
        source: "manual",
        approvalStatus: APPROVAL_STATUSES.PENDING,
        publicationStatus: PUBLICATION_STATUSES.UNPUBLISHED,
      });

      return ApiResponse.success(
        res,
        { product: ProductPresenter.publicView(product) },
        "Product created and queued for quality approval",
        201
      );
    } catch (err) {
      return ApiResponse.error(res, "CREATE_PRODUCT_FAILED", err.message, 500);
    }
  }

  static async getOrders(req, res) {
    try {
      const storeId = req.user?.storeId || "str_01";
      const orders = dataStore.find("orders", { sellerId: storeId });
      return ApiResponse.success(res, { orders: orders.map((o) => OrderPresenter.detailView(o)) });
    } catch (err) {
      return ApiResponse.error(res, "FETCH_SELLER_ORDERS_FAILED", err.message, 500);
    }
  }

  static async updateFulfillment(req, res) {
    try {
      const { id } = req.params;
      const { fulfillmentStatus, trackingNumber, courierProvider } = req.body;

      const order = await Order.findById(id);
      if (!order) {
        return ApiResponse.notFound(res, "Order not found.");
      }

      const updateData = {};
      if (fulfillmentStatus) updateData.fulfillmentStatus = fulfillmentStatus;
      if (trackingNumber) updateData.trackingNumber = trackingNumber;
      if (courierProvider) updateData.courierProvider = courierProvider;
      if (fulfillmentStatus === FULFILLMENT_STATUSES.SHIPPED && !order.dispatchDate) {
        updateData.dispatchDate = new Date().toISOString();
      }

      const updated = await Order.update(id, updateData);
      return ApiResponse.success(res, { order: OrderPresenter.detailView(updated) }, "Order status updated.");
    } catch (err) {
      return ApiResponse.error(res, "UPDATE_FULFILLMENT_FAILED", err.message, 500);
    }
  }

  static async getEarnings(req, res) {
    try {
      const storeId = req.user?.storeId || "str_01";
      const orders = dataStore.find("orders", { sellerId: storeId });
      const ledger = dataStore.find("ledgerEntries", (l) => l.description.includes(storeId) || l.referenceId.startsWith("ord_"));

      const grossSales = orders.reduce((sum, o) => sum + o.subtotal, 0);
      const totalCommission = orders.reduce((sum, o) => sum + o.platformCommission, 0);
      const netPayable = grossSales - totalCommission;

      return ApiResponse.success(res, {
        grossSales,
        totalCommission,
        netPayable,
        currency: "BDT",
        ledger,
      });
    } catch (err) {
      return ApiResponse.error(res, "FETCH_EARNINGS_FAILED", err.message, 500);
    }
  }
}

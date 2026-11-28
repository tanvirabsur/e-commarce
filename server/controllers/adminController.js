import { dataStore } from "../models/DataStore.js";
import { Product } from "../models/Product.js";
import { Store } from "../models/Store.js";
import { ApiResponse } from "../views/ApiResponse.js";
import { ProductPresenter, StorePresenter } from "../views/ViewPresenters.js";
import { APPROVAL_STATUSES, PUBLICATION_STATUSES } from "../config/constants.js";

export class AdminController {
  static async getKPI(req, res) {
    try {
      const orders = dataStore.orders || [];
      const products = dataStore.products || [];
      const stores = dataStore.stores || [];
      const users = dataStore.users || [];

      const totalGMV = orders.reduce((sum, o) => sum + o.total, 0);
      const totalCommission = orders.reduce((sum, o) => sum + o.platformCommission, 0);
      const pendingApprovalCount = products.filter((p) => p.approvalStatus === APPROVAL_STATUSES.PENDING).length;

      return ApiResponse.success(res, {
        kpi: {
          totalGMVBDT: totalGMV,
          commissionRevenueBDT: totalCommission,
          totalOrders: orders.length,
          totalProducts: products.length,
          activeStores: stores.length,
          registeredUsers: users.length,
          pendingModerationQueue: pendingApprovalCount,
        },
      });
    } catch (err) {
      return ApiResponse.error(res, "FETCH_KPI_FAILED", err.message, 500);
    }
  }

  static async getPendingModeration(req, res) {
    try {
      const pending = dataStore.find("products", (p) => p.approvalStatus === APPROVAL_STATUSES.PENDING);
      return ApiResponse.success(res, { pendingProducts: pending.map((p) => ProductPresenter.publicView(p)) });
    } catch (err) {
      return ApiResponse.error(res, "FETCH_MODERATION_FAILED", err.message, 500);
    }
  }

  static async moderateProduct(req, res) {
    try {
      const { id } = req.params;
      const { action, rejectionReason } = req.body; // action: 'approve' | 'reject'

      const product = await Product.findById(id);
      if (!product) {
        return ApiResponse.notFound(res, "Product not found.");
      }

      let updated;
      if (action === "approve") {
        updated = await Product.update(id, {
          approvalStatus: APPROVAL_STATUSES.APPROVED,
          publicationStatus: PUBLICATION_STATUSES.PUBLISHED,
          rejectionReason: undefined,
        });
      } else if (action === "reject") {
        updated = await Product.update(id, {
          approvalStatus: APPROVAL_STATUSES.REJECTED,
          publicationStatus: PUBLICATION_STATUSES.UNPUBLISHED,
          rejectionReason: rejectionReason || "Product does not meet high-quality inspection standards.",
        });
      } else {
        return ApiResponse.badRequest(res, "Action must be 'approve' or 'reject'.");
      }

      return ApiResponse.success(res, { product: ProductPresenter.publicView(updated) }, `Product ${action}d successfully.`);
    } catch (err) {
      return ApiResponse.error(res, "MODERATION_FAILED", err.message, 500);
    }
  }

  static async getSellers(req, res) {
    try {
      const stores = await Store.find();
      return ApiResponse.success(res, { sellers: stores });
    } catch (err) {
      return ApiResponse.error(res, "FETCH_ADMIN_SELLERS_FAILED", err.message, 500);
    }
  }

  static async toggleSellerVerification(req, res) {
    try {
      const { id } = req.params;
      const store = await Store.findById(id);
      if (!store) {
        return ApiResponse.notFound(res, "Store not found.");
      }

      const updated = await Store.update(id, { isVerified: !store.isVerified });
      return ApiResponse.success(res, { store: updated }, `Seller verification updated to ${updated.isVerified}`);
    } catch (err) {
      return ApiResponse.error(res, "TOGGLE_VERIFICATION_FAILED", err.message, 500);
    }
  }

  static async getFinanceLedger(req, res) {
    try {
      const ledger = dataStore.ledgerEntries || [];
      const totalCommission = ledger
        .filter((l) => l.account === "Commission Revenue")
        .reduce((sum, l) => sum + l.amount, 0);

      return ApiResponse.success(res, { totalCommissionCollected: totalCommission, ledger });
    } catch (err) {
      return ApiResponse.error(res, "FETCH_LEDGER_FAILED", err.message, 500);
    }
  }

  static async getSEOAudit(req, res) {
    const report = {
      overallScore: 94,
      sitemapCount: 48,
      robotsTxtActive: true,
      indexedPages: 48,
      noindexPages: 0,
      coreWebVitals: {
        lcp: "1.2s",
        fid: "14ms",
        cls: "0.01",
        inp: "42ms",
      },
      topKeywords: [
        { keyword: "Rajshahi Silk Saree price BD", position: 2, ctr: "11.4%", impressions: 14200 },
        { keyword: "Ultra 2 Titanium Smartwatch Bangladesh", position: 1, ctr: "16.8%", impressions: 21500 },
        { keyword: "Sundarbans raw honey price in Dhaka", position: 3, ctr: "9.2%", impressions: 8400 },
      ],
    };

    return ApiResponse.success(res, { seoHealth: report });
  }
}

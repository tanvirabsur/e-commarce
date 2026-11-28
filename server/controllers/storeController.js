import { Store } from "../models/Store.js";
import { dataStore } from "../models/DataStore.js";
import { ApiResponse } from "../views/ApiResponse.js";
import { StorePresenter, ProductPresenter } from "../views/ViewPresenters.js";
import { APPROVAL_STATUSES } from "../config/constants.js";

export class StoreController {
  static async getAllStores(req, res) {
    try {
      const stores = await Store.find();
      const presented = stores.map((s) => StorePresenter.publicProfile(s));
      return ApiResponse.success(res, { stores: presented });
    } catch (err) {
      return ApiResponse.error(res, "FETCH_STORES_FAILED", err.message, 500);
    }
  }

  static async getStoreBySlug(req, res) {
    try {
      const { slug } = req.params;
      const store = await Store.findBySlug(slug);

      if (!store) {
        return ApiResponse.notFound(res, "Merchant store not found.");
      }

      const products = dataStore
        .find("products", (p) => p.sellerId === store.id && p.approvalStatus === APPROVAL_STATUSES.APPROVED)
        .map((p) => ProductPresenter.publicView(p));

      return ApiResponse.success(res, {
        store: StorePresenter.publicProfile(store),
        products,
        totalProducts: products.length,
      });
    } catch (err) {
      return ApiResponse.error(res, "FETCH_STORE_FAILED", err.message, 500);
    }
  }
}

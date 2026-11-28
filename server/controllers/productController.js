import { Product } from "../models/Product.js";
import { Store } from "../models/Store.js";
import { dataStore } from "../models/DataStore.js";
import { ApiResponse } from "../views/ApiResponse.js";
import { ProductPresenter, StorePresenter } from "../views/ViewPresenters.js";
import { APPROVAL_STATUSES, PUBLICATION_STATUSES } from "../config/constants.js";

export class ProductController {
  static async getPublicProducts(req, res) {
    try {
      const { category, minPrice, maxPrice, brand, search, sortBy, page = 1, limit = 20 } = req.query;

      const filter = {
        approvalStatus: APPROVAL_STATUSES.APPROVED,
        publicationStatus: PUBLICATION_STATUSES.PUBLISHED,
      };

      if (category && category !== "all") {
        filter.categorySlug = category;
      }
      if (brand) {
        filter.brand = (b) => b && b.toLowerCase() === brand.toLowerCase();
      }

      const result = await Product.find(filter, { sortBy, page, limit });

      let items = result.items;
      if (minPrice || maxPrice) {
        const min = minPrice ? parseFloat(minPrice) : 0;
        const max = maxPrice ? parseFloat(maxPrice) : Infinity;
        items = items.filter((p) => p.price >= min && p.price <= max);
      }

      if (search) {
        const q = search.toLowerCase();
        items = items.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            (p.brand && p.brand.toLowerCase().includes(q))
        );
      }

      const presentedItems = items.map((p) => ProductPresenter.publicView(p));
      return ApiResponse.success(res, {
        products: presentedItems,
        pagination: {
          total: items.length,
          page: Number(page),
          limit: Number(limit),
          totalPages: Math.ceil(items.length / limit) || 1,
        },
      });
    } catch (err) {
      return ApiResponse.error(res, "FETCH_PRODUCTS_FAILED", err.message, 500);
    }
  }

  static async getProductBySlug(req, res) {
    try {
      const { slug } = req.params;
      const product = await Product.findBySlug(slug);

      if (!product || product.approvalStatus !== APPROVAL_STATUSES.APPROVED) {
        return ApiResponse.notFound(res, "Product not found or not published.");
      }

      const store = await Store.findById(product.sellerId);
      const related = dataStore
        .find("products", (p) => p.categorySlug === product.categorySlug && p.id !== product.id && p.approvalStatus === APPROVAL_STATUSES.APPROVED)
        .slice(0, 4)
        .map((p) => ProductPresenter.publicView(p));

      const reviews = dataStore.find("reviews", { productId: product.id });

      return ApiResponse.success(res, {
        product: ProductPresenter.publicView(product),
        store: StorePresenter.publicProfile(store),
        relatedProducts: related,
        reviews,
      });
    } catch (err) {
      return ApiResponse.error(res, "FETCH_PRODUCT_FAILED", err.message, 500);
    }
  }

  static async getTrendingBestSellers(req, res) {
    try {
      const products = dataStore
        .find("products", (p) => p.approvalStatus === APPROVAL_STATUSES.APPROVED)
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 8)
        .map((p) => ProductPresenter.publicView(p));

      return ApiResponse.success(res, { products });
    } catch (err) {
      return ApiResponse.error(res, "FETCH_TRENDING_FAILED", err.message, 500);
    }
  }

  static async getCategories(req, res) {
    try {
      const categories = dataStore.categories || [];
      return ApiResponse.success(res, { categories });
    } catch (err) {
      return ApiResponse.error(res, "FETCH_CATEGORIES_FAILED", err.message, 500);
    }
  }
}

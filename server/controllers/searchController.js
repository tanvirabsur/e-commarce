import { dataStore } from "../models/DataStore.js";
import { ApiResponse } from "../views/ApiResponse.js";
import { ProductPresenter } from "../views/ViewPresenters.js";
import { APPROVAL_STATUSES } from "../config/constants.js";

export class SearchController {
  static async searchProducts(req, res) {
    try {
      const { q = "", category = "all", priceRange = "all", viewMode = "list", sortBy = "relevance" } = req.query;

      let items = dataStore.find("products", (p) => p.approvalStatus === APPROVAL_STATUSES.APPROVED);

      // Search query filter (matches name, description, brand, category, features)
      if (q.trim()) {
        const query = q.toLowerCase();
        items = items.filter((p) => {
          return (
            p.name.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query) ||
            (p.brand && p.brand.toLowerCase().includes(query)) ||
            (p.features && p.features.some((f) => f.toLowerCase().includes(query)))
          );
        });
      }

      // Category filter
      if (category !== "all") {
        items = items.filter((p) => p.categorySlug === category);
      }

      // Price range filter
      if (priceRange === "under-1500") {
        items = items.filter((p) => p.price < 1500);
      } else if (priceRange === "1500-3000") {
        items = items.filter((p) => p.price >= 1500 && p.price <= 3000);
      } else if (priceRange === "above-3000") {
        items = items.filter((p) => p.price > 3000);
      }

      // Sorting
      if (sortBy === "price-asc") items.sort((a, b) => a.price - b.price);
      else if (sortBy === "price-desc") items.sort((a, b) => b.price - a.price);
      else if (sortBy === "rating") items.sort((a, b) => b.rating - a.rating);

      const presentedResults = viewMode === "list"
        ? items.map((p) => ProductPresenter.fiverrListView(p))
        : items.map((p) => ProductPresenter.publicView(p));

      return ApiResponse.success(res, {
        query: q,
        viewMode,
        totalFound: presentedResults.length,
        results: presentedResults,
      });
    } catch (err) {
      return ApiResponse.error(res, "SEARCH_FAILED", err.message, 500);
    }
  }

  static async getAutocompleteSuggestions(req, res) {
    try {
      const { q = "" } = req.query;
      if (!q.trim() || q.length < 2) {
        return ApiResponse.success(res, { suggestions: [] });
      }

      const query = q.toLowerCase();
      const matches = dataStore
        .find("products", (p) => p.approvalStatus === APPROVAL_STATUSES.APPROVED)
        .filter((p) => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query))
        .slice(0, 6)
        .map((p) => ({
          id: p.id,
          name: p.name,
          slug: p.slug,
          priceFormatted: `৳ ${p.price.toLocaleString("en-BD")}`,
          thumbnail: p.media?.[0]?.url || "",
          category: p.category,
        }));

      return ApiResponse.success(res, { suggestions: matches });
    } catch (err) {
      return ApiResponse.error(res, "AUTOCOMPLETE_FAILED", err.message, 500);
    }
  }
}

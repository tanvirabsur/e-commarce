import { Review } from "../models/Review.js";
import { dataStore } from "../models/DataStore.js";
import { ApiResponse } from "../views/ApiResponse.js";

export class ReviewController {
  static async getProductReviews(req, res) {
    try {
      const { productId } = req.params;
      const reviews = await Review.findByProductId(productId);
      return ApiResponse.success(res, { reviews });
    } catch (err) {
      return ApiResponse.error(res, "FETCH_REVIEWS_FAILED", err.message, 500);
    }
  }

  static async createReview(req, res) {
    try {
      const { productId, rating, comment, userName, userCity } = req.body;

      if (!productId || !rating || !comment) {
        return ApiResponse.badRequest(res, "Product ID, rating (1-5), and comment are required.");
      }

      const product = dataStore.findById("products", productId);
      if (!product) {
        return ApiResponse.notFound(res, "Product not found.");
      }

      const review = await Review.create({
        productId,
        userName: userName || req.user?.name || "Verified Customer",
        userCity: userCity || "Dhaka, Bangladesh",
        rating: Math.min(5, Math.max(1, parseInt(rating, 10))),
        comment,
      });

      return ApiResponse.success(res, { review }, "Review submitted successfully!", 201);
    } catch (err) {
      return ApiResponse.error(res, "CREATE_REVIEW_FAILED", err.message, 500);
    }
  }
}

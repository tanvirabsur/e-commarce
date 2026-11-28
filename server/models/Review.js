import { dataStore } from "./DataStore.js";

export class Review {
  static async findByProductId(productId) {
    return dataStore.find("reviews", { productId });
  }

  static async create(data) {
    const review = dataStore.create("reviews", {
      ...data,
      date: "Just now",
      helpfulCount: 0,
      verifiedPurchase: true,
    });

    // Update product rating and review count
    const product = dataStore.findById("products", data.productId);
    if (product) {
      const allReviews = dataStore.find("reviews", { productId: data.productId });
      const avg = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
      dataStore.findByIdAndUpdate("products", product.id, {
        rating: Math.round(avg * 10) / 10,
        reviewCount: allReviews.length,
      });
    }

    return review;
  }
}

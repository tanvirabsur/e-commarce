import { dataStore } from "./DataStore.js";
import { APPROVAL_STATUSES, PUBLICATION_STATUSES } from "../config/constants.js";

export class Product {
  static async find(filter = {}, options = {}) {
    let items = dataStore.find("products", filter);

    // Sorting
    if (options.sortBy) {
      if (options.sortBy === "price-asc") items.sort((a, b) => a.price - b.price);
      else if (options.sortBy === "price-desc") items.sort((a, b) => b.price - a.price);
      else if (options.sortBy === "rating") items.sort((a, b) => b.rating - a.rating);
      else if (options.sortBy === "newest") items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    const total = items.length;
    const page = parseInt(options.page, 10) || 1;
    const limit = parseInt(options.limit, 10) || 20;
    const startIndex = (page - 1) * limit;
    const paginatedItems = items.slice(startIndex, startIndex + limit);

    return {
      items: paginatedItems,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  static async findById(id) {
    return dataStore.findById("products", id);
  }

  static async findBySlug(slug) {
    return dataStore.findOne("products", { slug });
  }

  static async create(data) {
    const slug = data.slug || data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const product = dataStore.create("products", {
      ...data,
      slug,
      approvalStatus: data.approvalStatus || APPROVAL_STATUSES.PENDING,
      publicationStatus: data.publicationStatus || PUBLICATION_STATUSES.UNPUBLISHED,
      rating: 5.0,
      reviewCount: 0,
    });
    return product;
  }

  static async update(id, data) {
    return dataStore.findByIdAndUpdate("products", id, data);
  }

  static async delete(id) {
    return dataStore.findByIdAndDelete("products", id);
  }
}

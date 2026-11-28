import { dataStore } from "./DataStore.js";

export class Store {
  static async find(filter = {}) {
    return dataStore.find("stores", filter);
  }

  static async findById(id) {
    return dataStore.findById("stores", id);
  }

  static async findBySlug(slug) {
    return dataStore.findOne("stores", { slug });
  }

  static async create(data) {
    const slug = data.slug || data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    return dataStore.create("stores", {
      ...data,
      slug,
      isVerified: false,
      rating: 5.0,
      totalProducts: 0,
      totalSales: 0,
      commissionRatePercent: data.commissionRatePercent || 10,
    });
  }

  static async update(id, data) {
    return dataStore.findByIdAndUpdate("stores", id, data);
  }
}

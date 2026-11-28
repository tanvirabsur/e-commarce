export class ProductPresenter {
  static publicView(product) {
    if (!product) return null;
    const discountPercent = product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : 0;

    return {
      id: product.id,
      name: product.name,
      slug: product.slug,
      sellerId: product.sellerId,
      sellerName: product.sellerName,
      storeSlug: product.storeSlug,
      category: product.category,
      categorySlug: product.categorySlug,
      brand: product.brand,
      sku: product.sku,
      price: product.price,
      priceFormatted: `৳ ${product.price.toLocaleString("en-BD")}`,
      compareAtPrice: product.compareAtPrice,
      discountPercent,
      stock: product.stock,
      inStock: product.stock > 0,
      rating: product.rating,
      reviewCount: product.reviewCount,
      description: product.description,
      features: product.features || [],
      media: product.media || [],
      primaryImage: product.media?.[0]?.url || "",
      approvalStatus: product.approvalStatus,
      seo: product.seo || {},
      createdAt: product.createdAt,
    };
  }

  static fiverrListView(product) {
    const base = this.publicView(product);
    return {
      ...base,
      viewType: "fiverr_list",
      sellerBadge: "Verified Artisan",
      startingAtPrice: base.price,
      startingAtPriceFormatted: `Starting at ৳ ${base.price.toLocaleString("en-BD")}`,
      highlights: (base.features || []).slice(0, 3),
      cashOnDeliveryAvailable: true,
      openBoxInspection: true,
    };
  }
}

export class StorePresenter {
  static publicProfile(store) {
    if (!store) return null;
    return {
      id: store.id,
      name: store.name,
      slug: store.slug,
      ownerName: store.ownerName,
      isVerified: store.isVerified,
      rating: store.rating,
      totalProducts: store.totalProducts,
      totalSales: store.totalSales,
      joinedDate: store.joinedDate,
      description: store.description,
      logo: store.logo,
      coverImage: store.coverImage,
      address: store.address,
      district: store.district,
      fbPageUrl: store.fbPageUrl,
    };
  }
}

export class OrderPresenter {
  static detailView(order) {
    if (!order) return null;
    return {
      id: order.id,
      orderNumber: order.orderNumber,
      customerName: order.customerName,
      customerPhone: order.customerPhone,
      deliveryAddress: order.deliveryAddress,
      district: order.district,
      items: order.items,
      subtotal: order.subtotal,
      shippingCharge: order.shippingCharge,
      total: order.total,
      paymentMethod: order.paymentMethod,
      paymentStatus: order.paymentStatus,
      fulfillmentStatus: order.fulfillmentStatus,
      courierProvider: order.courierProvider,
      trackingNumber: order.trackingNumber,
      createdAt: order.createdAt,
    };
  }
}

export class AIShopperPresenter {
  static response(message, products = [], parsedCriteria = {}) {
    return {
      message,
      criteria: parsedCriteria,
      suggestedProducts: products.map((p) => ProductPresenter.publicView(p)),
      totalSuggestions: products.length,
    };
  }
}

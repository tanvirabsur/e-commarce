/**
 * Elyqor REST API Client
 * Connects Next.js Frontend with the Node.js MVC Server (http://localhost:5000/api/v1)
 */

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data: T;
  meta?: {
    timestamp: string;
    requestId: string;
  };
  error?: {
    code: string;
    message: string;
    details?: any[];
  };
}

// Token Storage Helpers
export const getAuthToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("elyqor_auth_token");
};

export const setAuthToken = (token: string): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem("elyqor_auth_token", token);
};

export const clearAuthToken = (): void => {
  if (typeof window === "undefined") return;
  localStorage.removeItem("elyqor_auth_token");
};

// Generic HTTP Request Helper
async function request<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getAuthToken();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  try {
    const res = await fetch(url, {
      ...options,
      headers,
    });

    const data = await res.json();
    return data;
  } catch (err: any) {
    // Network / Server connection fallback
    return {
      success: false,
      message: err.message || "Failed to connect to backend server.",
      data: null as any,
      error: {
        code: "NETWORK_ERROR",
        message: "Backend server is offline or unreachable. Running in fallback mode.",
      },
    };
  }
}

// 1. Auth API
export const authApi = {
  login: (email: string, password: string) =>
    request<{ user: any; store?: any; token: string }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  registerBuyer: (payload: { name: string; email: string; phone?: string; password: string }) =>
    request<{ user: any; token: string }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  registerSeller: (payload: {
    name: string;
    email: string;
    phone?: string;
    password: string;
    storeName: string;
    district?: string;
    fbPageUrl?: string;
  }) =>
    request<{ user: any; store: any; token: string }>("/auth/seller/register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getMe: () => request<{ user: any; store?: any }>("/auth/me"),
  logout: () => {
    clearAuthToken();
    return request("/auth/logout", { method: "POST" });
  },
};

// 2. Products API
export const productsApi = {
  getAll: (params?: { category?: string; minPrice?: number; maxPrice?: number; sortBy?: string; page?: number; limit?: number }) => {
    const query = new URLSearchParams();
    if (params?.category && params.category !== "all") query.set("category", params.category);
    if (params?.minPrice) query.set("minPrice", String(params.minPrice));
    if (params?.maxPrice) query.set("maxPrice", String(params.maxPrice));
    if (params?.sortBy) query.set("sortBy", params.sortBy);
    if (params?.page) query.set("page", String(params.page));
    if (params?.limit) query.set("limit", String(params.limit));
    return request<{ products: any[]; pagination: any }>(`/products?${query.toString()}`);
  },

  getTrending: () => request<{ products: any[] }>("/products/trending"),
  getCategories: () => request<{ categories: any[] }>("/products/categories"),
  getBySlug: (slug: string) => request<{ product: any; store: any; relatedProducts: any[]; reviews: any[] }>(`/products/${slug}`),
};

// 3. Search API (Fiverr-Style & Live Autocomplete)
export const searchApi = {
  search: (params: { q?: string; category?: string; priceRange?: string; viewMode?: "list" | "grid"; sortBy?: string }) => {
    const query = new URLSearchParams();
    if (params.q) query.set("q", params.q);
    if (params.category) query.set("category", params.category);
    if (params.priceRange) query.set("priceRange", params.priceRange);
    if (params.viewMode) query.set("viewMode", params.viewMode);
    if (params.sortBy) query.set("sortBy", params.sortBy);
    return request<{ query: string; viewMode: string; totalFound: number; results: any[] }>(`/search?${query.toString()}`);
  },

  autocomplete: (q: string) =>
    request<{ suggestions: Array<{ id: string; name: string; slug: string; priceFormatted: string; thumbnail: string; category: string }> }>(
      `/search/autocomplete?q=${encodeURIComponent(q)}`
    ),
};

// 4. Stores API
export const storesApi = {
  getAll: () => request<{ stores: any[] }>("/stores"),
  getBySlug: (slug: string) => request<{ store: any; products: any[]; totalProducts: number }>(`/stores/${slug}`),
};

// 5. Cart & Delivery Quote API
export const cartApi = {
  getQuote: (items: Array<{ id: string; quantity: number }>, district: string = "dhaka") =>
    request<{
      subtotal: number;
      shippingCharge: number;
      isFreeDelivery: boolean;
      freeDeliveryThreshold: number;
      deliveryZone: string;
      estimatedDeliveryTime: string;
      total: number;
      itemCount: number;
      items: any[];
    }>("/cart/quote", {
      method: "POST",
      body: JSON.stringify({ items, district }),
    }),

  getShippingRates: () => request<{ rates: Record<string, any> }>("/cart/shipping-rates"),
};

// 6. Orders API
export const ordersApi = {
  create: (payload: {
    customerName: string;
    customerPhone: string;
    deliveryAddress: string;
    district?: string;
    city?: string;
    paymentMethod?: "cod" | "online";
    items: Array<{ productId: string; quantity: number }>;
  }) =>
    request<{ order: any }>("/orders", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getBuyerOrders: () => request<{ orders: any[] }>("/orders/buyer"),
  getDetail: (orderNumber: string) => request<{ order: any }>(`/orders/${orderNumber}`),
  cancel: (orderId: string) => request<{ order: any }>(`/orders/${orderId}/cancel`, { method: "POST" }),
};

// 7. Order Tracking API
export const trackingApi = {
  track: (trackingNumber: string) =>
    request<{
      orderNumber: string;
      trackingNumber: string;
      courierProvider: string;
      fulfillmentStatus: string;
      customerName: string;
      deliveryAddress: string;
      itemsCount: number;
      items: Array<{ name: string; qty: number }>;
      timeline: Array<{ step: string; date: string | null; done: boolean; description: string }>;
    }>(`/tracking/${encodeURIComponent(trackingNumber)}`),
};

// 8. AI Personal Shopper & Stylist API
export const aiShopperApi = {
  chat: (prompt: string, conversationHistory?: any[]) =>
    request<{
      message: string;
      criteria: any;
      suggestedProducts: any[];
      totalSuggestions: number;
    }>("/ai-shopper/chat", {
      method: "POST",
      body: JSON.stringify({ prompt, conversationHistory }),
    }),
};

// 9. Customer Reviews API
export const reviewsApi = {
  getByProduct: (productId: string) => request<{ reviews: any[] }>(`/reviews/product/${productId}`),
  create: (payload: { productId: string; rating: number; comment: string; userName?: string; userCity?: string }) =>
    request<{ review: any }>("/reviews", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};

// 10. Seller Dashboard API
export const sellerApi = {
  getDashboard: () => request<{ storeName: string; storeSlug: string; rating: number; stats: any; recentOrders: any[] }>("/seller/dashboard"),
  getProducts: () => request<{ products: any[] }>("/seller/products"),
  createProduct: (payload: any) => request<{ product: any }>("/seller/products", { method: "POST", body: JSON.stringify(payload) }),
  getOrders: () => request<{ orders: any[] }>("/seller/orders"),
  updateFulfillment: (orderId: string, payload: { fulfillmentStatus?: string; trackingNumber?: string; courierProvider?: string }) =>
    request<{ order: any }>(`/seller/orders/${orderId}/fulfillment`, { method: "PATCH", body: JSON.stringify(payload) }),
  getEarnings: () => request<{ grossSales: number; totalCommission: number; netPayable: number; currency: string; ledger: any[] }>("/seller/earnings"),
};

// 11. Admin API
export const adminApi = {
  getKPI: () => request<{ kpi: any }>("/admin/kpi"),
  getPendingModeration: () => request<{ pendingProducts: any[] }>("/admin/moderation/pending"),
  moderateProduct: (id: string, action: "approve" | "reject", rejectionReason?: string) =>
    request<{ product: any }>(`/admin/moderation/${id}`, { method: "POST", body: JSON.stringify({ action, rejectionReason }) }),
  getSellers: () => request<{ sellers: any[] }>("/admin/sellers"),
  toggleSellerVerification: (storeId: string) => request<{ store: any }>(`/admin/sellers/${storeId}/verify`, { method: "PATCH" }),
  getLedger: () => request<{ totalCommissionCollected: number; ledger: any[] }>("/admin/finance/ledger"),
  getSEOAudit: () => request<{ seoHealth: any }>("/admin/seo/audit"),
};

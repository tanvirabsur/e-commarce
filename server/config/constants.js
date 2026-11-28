export const USER_ROLES = {
  BUYER: "buyer",
  SELLER: "seller",
  AUTHORITY: "authority",
  ADMIN: "admin",
};

export const APPROVAL_STATUSES = {
  DRAFT: "draft",
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
  SUSPENDED: "suspended",
  ARCHIVED: "archived",
};

export const PUBLICATION_STATUSES = {
  UNPUBLISHED: "unpublished",
  PUBLISHED: "published",
  ARCHIVED: "archived",
};

export const FULFILLMENT_STATUSES = {
  PENDING_CONFIRMATION: "pending_confirmation",
  CONFIRMED: "confirmed",
  PROCESSING: "processing",
  PACKED: "packed",
  SHIPPED: "shipped",
  OUT_FOR_DELIVERY: "out_for_delivery",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
  RETURN_REQUESTED: "return_requested",
};

export const PAYMENT_METHODS = {
  COD: "cod",
  ONLINE: "online",
};

export const COURIER_PROVIDERS = ["Steadfast", "Pathao", "RedX", "Paperfly"];

export const SHIPPING_RATES = {
  dhaka: { name: "Dhaka Metro", rate: 60, eta: "24-48 Hours", freeThreshold: 5000 },
  chittagong: { name: "Chittagong Metro", rate: 110, eta: "48-72 Hours", freeThreshold: 6000 },
  sylhet: { name: "Sylhet Metro", rate: 110, eta: "48-72 Hours", freeThreshold: 6000 },
  rajshahi: { name: "Rajshahi Division", rate: 120, eta: "48-72 Hours", freeThreshold: 6000 },
  khulna: { name: "Khulna Division", rate: 120, eta: "48-72 Hours", freeThreshold: 6000 },
  other: { name: "All Other Districts", rate: 130, eta: "72-96 Hours", freeThreshold: 7000 },
};

export const DEFAULT_COMMISSION_PERCENT = 10;

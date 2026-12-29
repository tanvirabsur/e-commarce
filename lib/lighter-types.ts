export type LighterCategory =
  | "Brass & Oil"
  | "Ultra-Slim"
  | "Engraved Editions"
  | "Gift Sets"
  | "Stealth & Side-Flip";

export type LighterShippingZone = "inside_dhaka" | "dhaka_sub" | "outside_dhaka";

export type LighterOrderStatus =
  | "pending"
  | "confirmed"
  | "packed"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface LighterHeroConfig {
  eyebrow: string;
  headline: string;
  subheadline: string;
  ctaPrimaryText: string;
  ctaSecondaryText: string;
  imageUrl: string;
  badgeNote: string;
}

export interface LighterEditorialConfig {
  eyebrow: string;
  headline: string;
  body: string;
  imageUrl: string;
  ctaText: string;
  specs: string[];
}

export interface LighterBundleTiers {
  freeDeliveryMinQty: number;
  tier3MinQty: number;
  tier3Discount: number;
  tier4MinQty: number;
  tier4Discount: number;
  bkashDiscountPercent: number;
}

export interface LighterShippingConfig {
  insideDhaka: number;
  dhakaSubArea: number;
  outsideDhaka: number;
}

export interface LighterContactConfig {
  hotline: string;
  whatsapp: string;
  email: string;
  address: string;
  tradeLicense: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
}

export interface LighterStoreConfig {
  isLive: boolean;
  brandName: string;
  brandSubtitle: string;
  monogram: string;
  tagline: string;
  accentColor: string;
  announcementEnabled: boolean;
  announcementText: string;
  hero: LighterHeroConfig;
  editorial: LighterEditorialConfig;
  bundleTiers: LighterBundleTiers;
  shipping: LighterShippingConfig;
  contact: LighterContactConfig;
  footerStory: string;
  updatedAt: string;
}

export interface LighterProduct {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: LighterCategory;
  finish: string;
  fuelType: string;
  dimensions: string;
  weight: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
  sku: string;
  badge?: string;
  description: string;
  features: string[];
  imageUrl: string;
  gallery: string[];
  isFeatured: boolean;
  isActive: boolean;
  rating: number;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface LighterOrderItem {
  productId: string;
  slug?: string;
  productUrl?: string;
  finish?: string;
  name: string;
  brand: string;
  sku: string;
  imageUrl: string;
  price: number;
  quantity: number;
}

export interface LighterOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  district: string;
  shippingZone: LighterShippingZone;
  deliveryAddress: string;
  paymentMethod: "cod" | "bkash";
  bkashTrxId?: string;
  items: LighterOrderItem[];
  itemCount: number;
  subtotal: number;
  bundleDiscount: number;
  bkashDiscount: number;
  shippingCharge: number;
  total: number;
  status: LighterOrderStatus;
  courierProvider?: string;
  trackingNumber?: string;
  notes?: string;
  adminNote?: string;
  telegramSent?: boolean;
  telegramError?: string;
  sheetsSynced?: boolean;
  sheetsError?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LighterReview {
  id: string;
  name: string;
  city: string;
  productName: string;
  rating: number;
  comment: string;
  verified: boolean;
  date: string;
  isVisible: boolean;
}

export interface LighterDatabase {
  config: LighterStoreConfig;
  products: LighterProduct[];
  orders: LighterOrder[];
  reviews: LighterReview[];
}

export interface LighterCartCalculation {
  itemCount: number;
  subtotal: number;
  bundleDiscount: number;
  bundleLabel: string | null;
  bkashDiscount: number;
  shippingCharge: number;
  isFreeDelivery: boolean;
  total: number;
  nextPerkText: string | null;
}

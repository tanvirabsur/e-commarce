# ✦ Elyqor Studio (এলিগর) — Multi-Vendor Social Commerce Marketplace

> **Bangladesh's Premier Multi-Vendor Social Commerce Marketplace & Studio**  
> Curated artisan textiles, verified tech gadgets, and certified organic harvest with doorstep open-box Cash on Delivery inspection across 64 districts.

---

## 🌟 Platform Highlights

* **Architecture:** Full-Stack decoupled architecture featuring **Next.js 16 (App Router)** frontend and a modular **Node.js + Express REST API (MVC Architecture)** backend.
* **Fiverr-Style Search UI:** List view & Grid view switcher, instant live autocomplete in navbar, and verified seller highlight tags.
* **AI Personal Shopper & Stylist:** Multi-turn conversational concierge that parses English, Bengali, and Banglish shopping briefs (budget, category, occasion) and recommends matching products with direct 1-click cart addition.
* **Doorstep 7-Point Quality Guarantee:** Open-box Cash on Delivery inspection promise.
* **Dynamic Courier Shipping Matrix:** District-based shipping calculation (Dhaka ৳60, Chittagong & Sylhet ৳110, other districts ৳130) with free delivery thresholds.
* **Live Courier Radar:** Real-time shipment tracking stepper supporting Steadfast, Pathao, RedX, and Paperfly consignment codes.
* **Merchant & Admin Portals:** Complete seller dashboard, order fulfillment, product moderation queue, platform SEO health auditor, and double-entry finance ledger.

---

## 📂 Project Architecture

```text
elyqor-client/
├── app/                          # Next.js App Router (48 verified routes)
│   ├── page.tsx                  # Luxury Editorial E-Commerce Homepage
│   ├── shop/                     # Shop & catalog showcase with category filters
│   ├── search/                   # Fiverr-style list & grid product search
│   ├── tracking/                 # Live shipment tracking radar
│   ├── products/[slug]/          # High-end product details showcase & reviews
│   ├── stores/ & stores/[slug]/  # Verified artisan merchant directory & store profiles
│   ├── login/ & register/        # Authentication for Buyers and Merchants
│   ├── seller/                   # Seller Hub (Orders, Products, Catalog Importer, Earnings)
│   ├── admin/                    # Admin Console (KPI, Product Moderation, SEO, Finance)
│   ├── lookbook/                 # Editorial fashion & artisan craft lookbook
│   └── inspection-guarantee/     # 7-Point physical quality inspection policy
│
├── components/
│   ├── ai/                       # AI Personal Shopper & Stylist Concierge Bot
│   ├── layout/                   # Sticky Navbar with live autocomplete & Cinematic Footer
│   ├── product/                  # FiverrProductListCard & ProductDetailView
│   ├── home/                     # TrendingBestSellers, FlashDropTimer, DeliveryEstimator
│   └── ui/                       # CartDrawer, QuickViewModal, Toast notifications
│
├── lib/
│   ├── api-client.ts             # Type-safe client connecting to http://localhost:5000/api/v1
│   ├── mock-data.ts              # Resilient fallback mock catalog
│   └── types.ts                  # Comprehensive TypeScript data contracts
│
└── server/                       # Node.js + Express REST API (Strict MVC Pattern)
    ├── server.js                 # Express server bootstrap & request logger
    ├── config/                   # Database (Hybrid DataStore/MongoDB) & Shipping constants
    ├── models/                   # [M] Data layer (Product, Store, User, Order, Review)
    ├── views/                    # [V] Presentation layer & SRS-compliant ApiResponse formatters
    ├── controllers/              # [C] Business logic handlers (Auth, Product, Search, AI, Seller, Admin)
    ├── routes/                   # Routing layer mapping endpoints under /api/v1
    └── middleware/               # JWT Authentication, RBAC Role Guards, & Global Error Handlers
```

---

## 🚀 Quick Start Guide

### 1. Prerequisites
* **Node.js:** v20.0.0 or higher (`v26.x` recommended)
* **Package Manager:** `pnpm` (or `npm`)

### 2. Install Dependencies
```bash
# Install frontend dependencies
pnpm install

# Install server dependencies
cd server
pnpm install
cd ..
```

### 3. Environment Configuration

#### Frontend (`.env.local` in project root):
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

#### Backend (`server/.env` inside `server/` folder):
```env
PORT=5000
NODE_ENV=development
JWT_SECRET=elyqor_super_secret_jwt_key_2026_bangladesh
JWT_EXPIRES_IN=7d
MONGODB_URI=mongodb://localhost:27017/elyqor_db
CLIENT_ORIGIN=http://localhost:3000
COMMISSION_RATE_DEFAULT=10
```

### 4. Running the Project

Open two terminal windows:

#### Terminal 1 — Start Backend Server:
```bash
# Watch mode (auto-reloads on file edits)
pnpm run server:dev

# Or standard mode:
pnpm run server
```
* API Server runs at: `http://localhost:5000`
* Health Check: `http://localhost:5000/api/v1/health`

#### Terminal 2 — Start Frontend Client:
```bash
pnpm run dev
```
* Storefront website runs at: `http://localhost:3000`

---

## 🔑 Pre-Seeded Test Credentials

| Role | Email | Password | Dashboard Access |
|---|---|---|---|
| **Super Admin** | `admin@elyqor.com` | `password123` | `/admin` (Platform KPI, Moderation, Finance, SEO) |
| **Quality Authority** | `authority@elyqor.com` | `password123` | `/admin/moderation` (Product Quality Review) |
| **Verified Merchant** | `seller@apexgadgets.com` | `password123` | `/seller` (Apex Gadgets Lab Store Management) |
| **Buyer / Customer** | `buyer@gmail.com` | `password123` | `/` (Checkout, Order History, Tracking) |

---

## 🛠️ Developer Guide: How to Add & Edit Everything

### 1. How to Add or Edit a Product
Products are maintained in the backend store and mirrored in the frontend fallback catalog:

* **Backend Data Store:** `server/models/DataStore.js` (`this.products`)
* **Frontend Mock Catalog:** `lib/mock-data.ts` (`MOCK_PRODUCTS`)

#### Product Object Template:
```javascript
{
  id: "prd_custom_01",
  sellerId: "str_01",
  sellerName: "Apex Gadgets Lab",
  storeSlug: "apex-gadgets-lab",
  name: "MagSafe Ultra Wireless Power Bank 10,000mAh",
  slug: "magsafe-ultra-wireless-powerbank-10000mah",
  category: "Smart Wearables & Tech",
  categorySlug: "smartwatches",
  brand: "UltraTech",
  sku: "MAG-PB-10K",
  price: 2150,                     // Price in BDT (৳)
  compareAtPrice: 2800,            // Original price for discount badge
  stock: 25,
  rating: 4.9,
  reviewCount: 38,
  description: "Magnetic wireless fast-charging power bank with 15W Qi output and LED battery indicator.",
  features: [
    "15W MagSafe Strong Snap Magnetic Wireless Output",
    "20W USB-C Power Delivery Fast Port",
    "Flight-Approved 10,000mAh Airline Safe Battery",
    "Slim 14mm Aircraft-Grade Aluminium Body",
    "Doorstep Open-Box Inspection Guaranteed"
  ],
  source: "manual",                // "manual" | "meta_catalog" | "csv"
  media: [
    {
      id: "med_custom_01",
      url: "https://images.unsplash.com/photo-1622445268047-975944111352?auto=format&fit=crop&w=900&q=80",
      alt: "MagSafe Ultra Wireless Power Bank",
      isPrimary: true,
      watermarkApplied: true,
      backgroundProcessed: true
    }
  ],
  approvalStatus: "approved",      // "approved" | "pending" | "rejected" | "draft"
  publicationStatus: "published",  // "published" | "unpublished"
  seo: {
    title: "MagSafe Wireless Power Bank Price in Bangladesh | Elyqor",
    description: "Buy authentic 10000mAh MagSafe Power Bank in BD for ৳2,150.",
    focusKeyword: "MagSafe power bank price BD"
  },
  createdAt: "2026-03-01T00:00:00.000Z",
  updatedAt: "2026-03-01T00:00:00.000Z"
}
```

---

### 2. How to Add or Edit a Store (Merchant)
Stores are defined in:
* **Backend:** `server/models/DataStore.js` (`this.stores`)
* **Frontend:** `lib/mock-data.ts` (`MOCK_STORES`)

#### Store Object Template:
```javascript
{
  id: "str_04",
  ownerId: "usr_seller_04",
  name: "Chittagong Leather Guild",
  slug: "chittagong-leather-guild",
  ownerName: "Zahidul Karim",
  phone: "+880 1812-998877",
  email: "zahid@leatherguild.com",
  isVerified: true,
  rating: 4.9,
  totalProducts: 24,
  totalSales: 1150,
  joinedDate: "Feb 2026",
  description: "Full-grain vegetable-tanned handcrafted leather wallets, belts, and bespoke duffle bags.",
  logo: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=240&h=240&q=80",
  coverImage: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&h=400&q=80",
  address: "Shop 12, GEC Circle",
  district: "Chittagong",
  fbPageUrl: "https://facebook.com/chittagongleatherguild",
  commissionRatePercent: 10
}
```

---

### 3. How to Configure Shipping Fees & Districts
Shipping rates and transit delivery times for all 64 districts in Bangladesh are configured in:
* **File:** `server/config/constants.js` → `SHIPPING_RATES`

```javascript
export const SHIPPING_RATES = {
  dhaka: { name: "Dhaka Metro", rate: 60, eta: "24-48 Hours", freeThreshold: 3000 },
  chittagong: { name: "Chittagong Metro", rate: 110, eta: "48-72 Hours", freeThreshold: 4000 },
  sylhet: { name: "Sylhet Metro", rate: 110, eta: "48-72 Hours", freeThreshold: 4000 },
  rajshahi: { name: "Rajshahi Division", rate: 120, eta: "48-72 Hours", freeThreshold: 4000 },
  khulna: { name: "Khulna Division", rate: 120, eta: "48-72 Hours", freeThreshold: 4000 },
  other: { name: "All Other Districts", rate: 130, eta: "72-96 Hours", freeThreshold: 5000 }
};
```
* **To adjust delivery fees:** Change `rate` (e.g. `60` BDT).
* **To adjust free shipping threshold:** Change `freeThreshold` (e.g. `3000` BDT).

---

### 4. How to Extend the AI Personal Shopper & Stylist Bot
The AI Shopper interprets natural language briefs in English, Bengali, and Banglish. To add new prompt triggers, occasions, or categories:

* **File:** `server/controllers/aiShopperController.js` (`processBrief` method)

```javascript
// Example: Add a new detection for 'leather bags' or 'wallets'
else if (lower.includes("wallet") || lower.includes("leather") || lower.includes("chamra") || lower.includes("belt")) {
  criteria.category = "Handcrafted Leather";
  matchedProducts = allApproved.filter(p => p.categorySlug === "leather-goods");
  responseText = `Here are our genuine full-grain vegetable-tanned leather pieces handcrafted by certified Chittagong leather artisans.`;
}
```

---

### 5. How to Add a New REST API Endpoint (MVC Flow)
When adding a new feature (e.g. `Coupons` or `Wishlist`):

1. **Model:** Create `server/models/Coupon.js` defining query and persistence methods.
2. **View Presenter:** Add `CouponPresenter` in `server/views/ViewPresenters.js` to format output.
3. **Controller:** Create `server/controllers/couponController.js` to handle request & response using `ApiResponse.success(res, data)`.
4. **Route:** Create `server/routes/couponRoutes.js` and map HTTP methods (`GET /`, `POST /apply`).
5. **Mount Router:** In `server/routes/apiRoutes.js`, add:
   ```javascript
   import couponRoutes from "./couponRoutes.js";
   router.use("/coupons", couponRoutes);
   ```
6. **Frontend API Client:** In `lib/api-client.ts`, add the typed helper:
   ```typescript
   export const couponsApi = {
     apply: (code: string) => request(`/coupons/apply`, { method: "POST", body: JSON.stringify({ code }) })
   };
   ```

---

## 📡 REST API Endpoint Quick Reference

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `GET` | `/api/v1/health` | Public | System uptime & health report |
| `POST` | `/api/v1/auth/login` | Public | Sign in user (returns JWT token) |
| `POST` | `/api/v1/auth/register` | Public | Register new customer buyer account |
| `POST` | `/api/v1/auth/seller/register` | Public | Submit merchant store application |
| `GET` | `/api/v1/products` | Public | Browse catalog (`?category=...&sortBy=...`) |
| `GET` | `/api/v1/products/:slug` | Public | Product deep-dive with merchant & reviews |
| `GET` | `/api/v1/products/trending` | Public | Top-rated best seller drops |
| `GET` | `/api/v1/search` | Public | Fiverr-style search (`?q=...&viewMode=list`) |
| `GET` | `/api/v1/search/autocomplete` | Public | Live navbar search dropdown suggestions |
| `GET` | `/api/v1/stores` | Public | Verified artisan stores directory |
| `GET` | `/api/v1/stores/:slug` | Public | Store profile with merchant inventory |
| `POST` | `/api/v1/cart/quote` | Public | District delivery fee & quote calculator |
| `POST` | `/api/v1/ai-shopper/chat` | Public | AI Stylist brief parser & product curator |
| `GET` | `/api/v1/tracking/:trackingNumber` | Public | Real-time courier parcel tracking stepper |
| `POST` | `/api/v1/orders` | Authenticated | Place order (Cash on Delivery / Online) |
| `GET` | `/api/v1/seller/dashboard` | Seller | Merchant metrics (GMV, orders, payouts) |
| `PATCH` | `/api/v1/seller/orders/:id/fulfillment` | Seller | Dispatch shipment & assign courier tracking |
| `GET` | `/api/v1/admin/kpi` | Admin | Executive marketplace KPI overview |
| `POST` | `/api/v1/admin/moderation/:id` | Admin | Approve or reject submitted merchant products |
| `GET` | `/api/v1/admin/finance/ledger` | Admin | Double-entry commission & payout ledger |

---

## 🧪 Testing & Verification

Run the automated backend test suite:
```bash
node server/test-api.js
```
*(Executes 10 automated end-to-end integration tests with exit code 0)*

Run production Next.js compilation:
```bash
pnpm run build
```
*(Compiles all 48 static and dynamic routes with zero TypeScript or linting errors)*

---

## 📄 License & Attribution

Designed and engineered for the **Elyqor Social Commerce Platform**. All artisan product designs, photographs, and logos are reserved by their respective verified makers and ateliers.

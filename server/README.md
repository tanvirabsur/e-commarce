# ✦ Elyqor Social Commerce REST API (MVC Architecture)

Production-grade Node.js + Express REST API designed for the Bangladesh Multi-Vendor Social Commerce Marketplace. Built with strict **MVC (Model-View-Controller)** pattern.

---

## 🏛️ Architecture Breakdown

```
server/
├── package.json               # Backend dependencies & npm scripts
├── server.js                  # Entry point (Express bootstrap & listener)
├── config/
│   ├── db.js                  # Hybrid DataStore connection (Mongoose/In-Memory)
│   └── constants.js           # Roles, statuses, Bangladesh shipping matrix, courier list
├── models/                    # [M] Data layer & persistence
│   ├── DataStore.js           # Unified repository loaded with mock & seed catalog
│   ├── User.js                # Auth, bcrypt hashing, JWT issuance & verification
│   ├── Product.js             # Product catalog, stock, SEO, status workflows
│   ├── Store.js               # Merchant store profiles, verification & commission
│   ├── Order.js               # Multi-vendor order creation, BDT calculation, ledger
│   └── Review.js              # 100% verified customer ratings & reviews
├── views/                     # [V] Presentation layer & Response Formatters
│   ├── ApiResponse.js         # Unified SRS response format ({ success, data, meta })
│   └── ViewPresenters.js      # Public, Fiverr-style list, and Seller sanitizers
├── controllers/               # [C] Business logic handlers
│   ├── authController.js      # Buyer/Seller register, login, session validation
│   ├── productController.js   # Public catalog, filters, categories, best sellers
│   ├── searchController.js    # Fiverr-style list search, query, budget, autocomplete
│   ├── storeController.js     # Merchant store directory & public profiles
│   ├── orderController.js     # Order placement (COD/Online), buyer orders, cancellation
│   ├── cartController.js      # District delivery quotes (Dhaka ৳60, Chittagong ৳110)
│   ├── reviewController.js    # Product review submission and query
│   ├── trackingController.js  # Courier tracking (Steadfast, Pathao, RedX, Paperfly)
│   ├── aiShopperController.js # AI Personal Stylist brief parser & recommendation engine
│   ├── sellerController.js    # Merchant dashboard, inventory CRUD, order dispatch
│   └── adminController.js     # Platform KPI, product moderation, SEO audit, ledger
├── routes/                    # Route endpoints mapping to Controllers
│   ├── apiRoutes.js           # Root aggregator at /api/v1
│   ├── authRoutes.js          # /api/v1/auth
│   ├── productRoutes.js       # /api/v1/products
│   ├── searchRoutes.js        # /api/v1/search
│   ├── storeRoutes.js         # /api/v1/stores
│   ├── orderRoutes.js         # /api/v1/orders
│   ├── cartRoutes.js          # /api/v1/cart
│   ├── reviewRoutes.js        # /api/v1/reviews
│   ├── trackingRoutes.js      # /api/v1/tracking
│   ├── aiShopperRoutes.js     # /api/v1/ai-shopper
│   ├── sellerRoutes.js        # /api/v1/seller
│   └── adminRoutes.js         # /api/v1/admin
└── middleware/
    ├── authMiddleware.js      # JWT token authentication & RBAC authorization
    ├── loggerMiddleware.js    # Request tracing & request ID generation
    └── errorMiddleware.js     # Centralized 404 & error handlers
```

---

## 🚀 Running the Server

### 1. From the project root (`elyqor-client`):
```bash
# Start server with watch mode (auto-reload on edit)
pnpm run server:dev

# Or standard start
pnpm run server
```

### 2. From inside the `server/` directory:
```bash
cd server
pnpm run dev
```

Server starts at: `http://localhost:5000`
API Base URL: `http://localhost:5000/api/v1`

---

## 🔑 Pre-Seeded Test Credentials

| Role | Email | Password | Permissions |
|---|---|---|---|
| **Super Admin** | `admin@elyqor.com` | `password123` | Full platform KPI, Product moderation, SEO, Ledger |
| **Authority** | `authority@elyqor.com` | `password123` | Product inspection & moderation |
| **Seller** | `seller@apexgadgets.com` | `password123` | Apex Gadgets Lab dashboard, inventory, orders |
| **Buyer** | `buyer@gmail.com` | `password123` | Shopping cart, checkout, order history |

---

## 📡 REST API Endpoint Directory

### Public Endpoints:
- `GET /` — API root explorer
- `GET /api/v1/health` — System uptime and health
- `POST /api/v1/auth/register` — Buyer registration
- `POST /api/v1/auth/seller/register` — Seller registration
- `POST /api/v1/auth/login` — Account login (returns JWT token)
- `GET /api/v1/products` — List public products (supports `?category=...&minPrice=...&sortBy=...`)
- `GET /api/v1/products/trending` — Top best-selling items
- `GET /api/v1/products/categories` — Category list
- `GET /api/v1/products/:slug` — Product details with merchant profile & related items
- `GET /api/v1/search` — Fiverr-style search (`?q=sneakers&viewMode=list&priceRange=under-1500`)
- `GET /api/v1/search/autocomplete` — Live searchbar autocomplete (`?q=watch`)
- `GET /api/v1/stores` — List verified artisan merchants
- `GET /api/v1/stores/:slug` — Merchant store profile & products
- `POST /api/v1/cart/quote` — Real-time quote with district delivery rates
- `GET /api/v1/tracking/:trackingNumber` — Shipment tracking timeline (e.g. `ST-BD-89210-DH`)
- `POST /api/v1/ai-shopper/chat` — AI Personal Stylist brief processor
- `GET /api/v1/reviews/product/:productId` — Customer reviews

### Authenticated Endpoints:
- `GET /api/v1/auth/me` — Current user profile (`Bearer <token>`)
- `POST /api/v1/orders` — Place order with Cash on Delivery or Online payment
- `GET /api/v1/orders/buyer` — Current buyer's order history
- `POST /api/v1/reviews` — Submit a product review

### Seller Endpoints (`Authorization: Bearer <seller_token>`):
- `GET /api/v1/seller/dashboard` — Merchant metrics (Gross sales, commission, pending fulfillments)
- `GET /api/v1/seller/products` — Merchant's product listings
- `POST /api/v1/seller/products` — Create and submit product for quality review
- `GET /api/v1/seller/orders` — Orders assigned to this merchant
- `PATCH /api/v1/seller/orders/:id/fulfillment` — Update status (`packed`, `shipped` with tracking)
- `GET /api/v1/seller/earnings` — Financial summary and payable balance

### Admin Endpoints (`Authorization: Bearer <admin_token>`):
- `GET /api/v1/admin/kpi` — Platform GMV, commission revenue, active store metrics
- `GET /api/v1/admin/moderation/pending` — Products awaiting inspection
- `POST /api/v1/admin/moderation/:id` — Approve (`action: "approve"`) or Reject product
- `GET /api/v1/admin/sellers` — List all merchants & toggle verification
- `GET /api/v1/admin/finance/ledger` — Double-entry accounting ledger statements
- `GET /api/v1/admin/seo/audit` — Platform SEO scores & Core Web Vitals audit

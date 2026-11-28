import { USER_ROLES, APPROVAL_STATUSES, PUBLICATION_STATUSES, FULFILLMENT_STATUSES } from "../config/constants.js";

class InMemoryDataStore {
  constructor() {
    this.users = [
      {
        id: "usr_admin_01",
        name: "Elyqor Super Admin",
        email: "admin@elyqor.com",
        phone: "+880 1700-000001",
        role: USER_ROLES.ADMIN,
        passwordHash: "$2a$10$rkQyCCRgWEQ0iPistU8mr.WkbiIvmG8kMzfNfslrqu3sFOTE8H1VO", // Password: password123
        status: "active",
        createdAt: "2026-01-01T00:00:00.000Z",
      },
      {
        id: "usr_auth_01",
        name: "Quality Review Authority",
        email: "authority@elyqor.com",
        phone: "+880 1700-000002",
        role: USER_ROLES.AUTHORITY,
        passwordHash: "$2a$10$rkQyCCRgWEQ0iPistU8mr.WkbiIvmG8kMzfNfslrqu3sFOTE8H1VO", // Password: password123
        status: "active",
        createdAt: "2026-01-01T00:00:00.000Z",
      },
      {
        id: "usr_seller_01",
        name: "Tanvir Ahmed",
        email: "seller@apexgadgets.com",
        phone: "+880 1712-345678",
        role: USER_ROLES.SELLER,
        storeId: "str_01",
        passwordHash: "$2a$10$rkQyCCRgWEQ0iPistU8mr.WkbiIvmG8kMzfNfslrqu3sFOTE8H1VO", // Password: password123
        status: "active",
        createdAt: "2026-01-15T00:00:00.000Z",
      },
      {
        id: "usr_buyer_01",
        name: "Sabbir Hossain",
        email: "buyer@gmail.com",
        phone: "+880 1755-123456",
        role: USER_ROLES.BUYER,
        passwordHash: "$2a$10$rkQyCCRgWEQ0iPistU8mr.WkbiIvmG8kMzfNfslrqu3sFOTE8H1VO", // Password: password123
        status: "active",
        createdAt: "2026-02-01T00:00:00.000Z",
        addresses: [
          {
            id: "addr_01",
            label: "Home",
            recipientName: "Sabbir Hossain",
            phone: "+880 1755-123456",
            address: "House 24, Road 11, Banani",
            district: "dhaka",
            isDefault: true,
          },
        ],
      },
    ];

    this.stores = [
      {
        id: "str_01",
        ownerId: "usr_seller_01",
        name: "Apex Gadgets Lab",
        slug: "apex-gadgets-lab",
        ownerName: "Tanvir Ahmed",
        phone: "+880 1712-345678",
        email: "seller@apexgadgets.com",
        isVerified: true,
        rating: 4.9,
        totalProducts: 48,
        totalSales: 2840,
        joinedDate: "Jan 2026",
        description: "Curated premium smart wearables, noise-cancelling audio, and MagSafe accessories. Verified authentic tech with official warranty.",
        logo: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=240&h=240&q=80",
        coverImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&h=400&q=80",
        address: "Level 4, Multiplan Center, New Elephant Road",
        district: "Dhaka",
        fbPageUrl: "https://facebook.com/apexgadgetslab",
        commissionRatePercent: 10,
        createdAt: "2026-01-15T00:00:00.000Z",
      },
      {
        id: "str_02",
        ownerId: "usr_seller_02",
        name: "Aarohi Heritage Silks",
        slug: "aarohi-heritage-silks",
        ownerName: "Nusrat Jahan",
        phone: "+880 1819-876543",
        email: "nusrat@aarohisilks.com",
        isVerified: true,
        rating: 4.9,
        totalProducts: 64,
        totalSales: 1890,
        joinedDate: "Feb 2026",
        description: "Authentic handloom Rajshahi mulberry silk, jamdani sarees, and handcrafted indigenous artisan textiles.",
        logo: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=240&h=240&q=80",
        coverImage: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&h=400&q=80",
        address: "Block B, Mirpur-1 Silk Enclave",
        district: "Dhaka",
        fbPageUrl: "https://facebook.com/aarohisilks",
        commissionRatePercent: 10,
        createdAt: "2026-02-01T00:00:00.000Z",
      },
      {
        id: "str_03",
        ownerId: "usr_seller_03",
        name: "Bengal Organic Harvest",
        slug: "bengal-organic-harvest",
        ownerName: "Mahmud Hasan",
        phone: "+880 1911-223344",
        email: "mahmud@bengalharvest.com",
        isVerified: true,
        rating: 4.8,
        totalProducts: 36,
        totalSales: 3420,
        joinedDate: "Nov 2025",
        description: "Raw Sundarbans mangrove forest honey, cold-pressed mustard oil, and certified pure organic pantry essentials.",
        logo: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=240&h=240&q=80",
        coverImage: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=1200&h=400&q=80",
        address: "Agrabad Commercial Area",
        district: "Chittagong",
        fbPageUrl: "https://facebook.com/bengalorganicharvest",
        commissionRatePercent: 8,
        createdAt: "2025-11-10T00:00:00.000Z",
      },
    ];

    this.categories = [
      { id: "cat_01", name: "Smart Wearables & Tech", slug: "smartwatches", icon: "Watch", productCount: 42 },
      { id: "cat_02", name: "Sneakers & Footwear", slug: "footwear", icon: "Footprints", productCount: 38 },
      { id: "cat_03", name: "Artisan Silk & Sarees", slug: "traditional-fashion", icon: "Sparkles", productCount: 56 },
      { id: "cat_04", name: "Designer Apparel & Tops", slug: "apparel", icon: "Shirt", productCount: 44 },
      { id: "cat_05", name: "Canvas Bags & Totes", slug: "bags", icon: "ShoppingBag", productCount: 29 },
      { id: "cat_06", name: "Audio & Acoustics", slug: "audio", icon: "Headphones", productCount: 31 },
      { id: "cat_07", name: "Organic Pantry & Tea", slug: "organic-food", icon: "Leaf", productCount: 25 },
      { id: "cat_08", name: "Heritage Home Decor", slug: "home-decor", icon: "Home", productCount: 20 },
    ];

    this.products = [
      {
        id: "prd_01",
        sellerId: "str_01",
        sellerName: "Apex Gadgets Lab",
        storeSlug: "apex-gadgets-lab",
        name: "Ultra 2 Titanium Smartwatch - 2.19\" AMOLED & Wireless Fast Charging",
        slug: "ultra-2-titanium-smartwatch-amoled",
        category: "Smart Wearables",
        categorySlug: "smartwatches",
        brand: "UltraTech",
        sku: "ULT-TITAN-02",
        price: 1850,
        compareAtPrice: 2450,
        stock: 42,
        rating: 4.9,
        reviewCount: 148,
        description: "Aerospace-grade titanium alloy chassis with 2.19\" ultra-bright AMOLED display. Features Bluetooth 5.3 HD calling, ECG monitoring, and IP68 waterproof rating.",
        features: [
          "2.19 inch High-Density AMOLED Display (60Hz)",
          "Aerospace-Grade Titanium Alloy Case",
          "Wireless Qi Magnetic Fast Charging (48h Battery)",
          "Comprehensive Biometric Heart & SpO2 Tracking",
          "Dual Microphone Clear Call Noise Isolation",
        ],
        source: "meta_catalog",
        sourcePageName: "Apex Gadgets Official Page",
        media: [
          {
            id: "med_01",
            url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
            alt: "Ultra 2 Titanium Smartwatch with premium sport band",
            isPrimary: true,
            watermarkApplied: true,
            backgroundProcessed: true,
          },
          {
            id: "med_02",
            url: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=80",
            alt: "Smartwatch biometric health tracking interface",
            watermarkApplied: true,
          },
        ],
        approvalStatus: APPROVAL_STATUSES.APPROVED,
        publicationStatus: PUBLICATION_STATUSES.PUBLISHED,
        seo: {
          title: "Ultra 2 Titanium Smartwatch Price in Bangladesh | Elyqor",
          description: "Buy authentic Ultra 2 Titanium Smartwatch in Bangladesh for ৳1,850.",
          focusKeyword: "Titanium smartwatch price BD",
          canonicalUrl: "https://elyqor.com/products/ultra-2-titanium-smartwatch-amoled",
        },
        createdAt: "2026-02-15T00:00:00.000Z",
        updatedAt: "2026-03-01T00:00:00.000Z",
      },
      {
        id: "prd_02",
        sellerId: "str_01",
        sellerName: "Apex Gadgets Lab",
        storeSlug: "apex-gadgets-lab",
        name: "Acoustic Pro Wireless Earbuds - 45dB Active Noise Cancellation",
        slug: "acoustic-pro-wireless-earbuds-anc",
        category: "Audio & Accessories",
        categorySlug: "audio",
        brand: "SonicWave",
        sku: "SW-ANC-PRO",
        price: 2150,
        compareAtPrice: 2850,
        stock: 65,
        rating: 4.8,
        reviewCount: 92,
        description: "Hybrid dual-feedforward 45dB active noise cancelling with spatial audio calibration. Low latency 38ms gaming mode and 32-hour playback case.",
        features: [
          "Hybrid 45dB Active Noise Cancellation",
          "11mm Biological Carbon Diaphragm Drivers",
          "38ms Ultra-Low Gaming Audio Latency",
          "32 Hours Total Playback with USB-C Case",
          "IPX5 Sweat and Water Resistance",
        ],
        source: "meta_catalog",
        sourcePageName: "Apex Gadgets Official Page",
        media: [
          {
            id: "med_03",
            url: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=80",
            alt: "Acoustic Pro Wireless Earbuds in matte black charging case",
            isPrimary: true,
            watermarkApplied: true,
            backgroundProcessed: true,
          },
        ],
        approvalStatus: APPROVAL_STATUSES.APPROVED,
        publicationStatus: PUBLICATION_STATUSES.PUBLISHED,
        seo: {
          title: "Acoustic Pro ANC Earbuds Price in BD | Elyqor",
          description: "Acoustic Pro Wireless Earbuds with 45dB Active Noise Cancellation for ৳2,150.",
          focusKeyword: "ANC earbuds Bangladesh",
        },
        createdAt: "2026-02-18T00:00:00.000Z",
        updatedAt: "2026-03-02T00:00:00.000Z",
      },
      {
        id: "prd_03",
        sellerId: "str_02",
        sellerName: "Aarohi Heritage Silks",
        storeSlug: "aarohi-heritage-silks",
        name: "Handloom Rajshahi Mulberry Silk Saree - Zari Floral Weave",
        slug: "handloom-rajshahi-mulberry-silk-saree",
        category: "Artisan Silk & Sarees",
        categorySlug: "traditional-fashion",
        brand: "Aarohi",
        sku: "AAR-SILK-01",
        price: 6850,
        compareAtPrice: 8500,
        stock: 14,
        rating: 5.0,
        reviewCount: 46,
        description: "Pure 100% genuine Rajshahi mulberry silk hand-spun on traditional wooden pit looms with intricate silver zari floral work. Certified authentic handloom weave.",
        features: [
          "100% Certified Pure Rajshahi Mulberry Silk",
          "Genuine Metallic Silver Zari Weaving",
          "Feather-Light Drape (Under 420 Grams)",
          "Matching 80cm Unstitched Blouse Piece Included",
          "Dry Clean Only Handloom Heritage Care",
        ],
        source: "manual",
        media: [
          {
            id: "med_04",
            url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80",
            alt: "Handloom Rajshahi Mulberry Silk Saree in regal emerald and silver zari",
            isPrimary: true,
            watermarkApplied: true,
            backgroundProcessed: true,
          },
        ],
        approvalStatus: APPROVAL_STATUSES.APPROVED,
        publicationStatus: PUBLICATION_STATUSES.PUBLISHED,
        seo: {
          title: "Pure Rajshahi Mulberry Silk Saree in Bangladesh | Elyqor",
          description: "Handcrafted pure Rajshahi silk saree with zari weave.",
          focusKeyword: "Rajshahi silk saree price BD",
        },
        createdAt: "2026-02-10T00:00:00.000Z",
        updatedAt: "2026-02-28T00:00:00.000Z",
      },
      {
        id: "prd_04",
        sellerId: "str_03",
        sellerName: "Bengal Organic Harvest",
        storeSlug: "bengal-organic-harvest",
        name: "Sundarbans Wild Mangrove Raw Honey - 500g Glass Jar",
        slug: "sundarbans-wild-mangrove-raw-honey",
        category: "Organic Food & Spices",
        categorySlug: "organic-food",
        brand: "Bengal Harvest",
        sku: "BOH-HON-500",
        price: 850,
        compareAtPrice: 1050,
        stock: 95,
        rating: 4.9,
        reviewCount: 215,
        description: "100% pure, unpasteurized wild forest honey ethically sourced from traditional Mouwals of the Sundarbans mangrove biosphere. Naturally rich in enzymes and antioxidants.",
        features: [
          "100% Raw Unfiltered Sundarbans Forest Honey",
          "Zero Added Sugar, Preservatives or Chemicals",
          "Natural Pollen and Propolis Intact",
          "Sealed in Food-Grade Recyclable Glass Jar",
          "Lab-Tested Moisture Content Under 18%",
        ],
        source: "meta_catalog",
        sourcePageName: "Bengal Organic Harvest Official",
        media: [
          {
            id: "med_05",
            url: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=900&q=80",
            alt: "Sundarbans Wild Honey glass jar with wooden honey dipper",
            isPrimary: true,
            watermarkApplied: true,
            backgroundProcessed: true,
          },
        ],
        approvalStatus: APPROVAL_STATUSES.APPROVED,
        publicationStatus: PUBLICATION_STATUSES.PUBLISHED,
        seo: {
          title: "Sundarbans Raw Honey Price in BD | Elyqor",
          description: "Authentic Sundarbans wild mangrove honey 500g.",
          focusKeyword: "Sundarbans honey price BD",
        },
        createdAt: "2026-01-25T00:00:00.000Z",
        updatedAt: "2026-02-20T00:00:00.000Z",
      },
      {
        id: "prd_07",
        sellerId: "str_01",
        sellerName: "Apex Gadgets Lab",
        storeSlug: "apex-gadgets-lab",
        name: "Casual Retro Runner Sneakers - Breathable Air Cushion Sole",
        slug: "casual-retro-runner-sneakers",
        category: "Footwear & Shoes",
        categorySlug: "footwear",
        brand: "UrbanWalk",
        sku: "UW-SNEAK-07",
        price: 2450,
        compareAtPrice: 3200,
        stock: 35,
        rating: 4.8,
        reviewCount: 112,
        description: "Vintage aesthetics engineered for all-day comfort. Features lightweight dual-density EVA foam midsole, non-slip rubber traction, and ventilated mesh uppers.",
        features: [
          "Dual-Density Cushion EVA Midsole",
          "Ventilated Breathable Mesh Uppers",
          "Ergonomic Arch Support Insole",
          "Heavy-Duty High-Grip Rubber Outsole",
          "Machine Washable Cold Cycle",
        ],
        source: "meta_catalog",
        media: [
          {
            id: "med_08",
            url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
            alt: "Casual Retro Runner Sneakers side profile in vibrant sport colorway",
            isPrimary: true,
            watermarkApplied: true,
            backgroundProcessed: true,
          },
        ],
        approvalStatus: APPROVAL_STATUSES.APPROVED,
        publicationStatus: PUBLICATION_STATUSES.PUBLISHED,
        seo: {
          title: "Retro Runner Sneakers Price in Bangladesh | Elyqor",
          description: "Comfortable casual runner sneakers with air cushion sole.",
          focusKeyword: "Casual sneakers BD price",
        },
        createdAt: "2026-02-12T00:00:00.000Z",
        updatedAt: "2026-03-02T00:00:00.000Z",
      },
    ];

    this.orders = [
      {
        id: "ord_101",
        orderNumber: "EL-2026-90812",
        buyerId: "usr_buyer_01",
        sellerId: "str_01",
        sellerName: "Apex Gadgets Lab",
        customerName: "Sabbir Hossain",
        customerPhone: "+880 1755-123456",
        deliveryAddress: "House 24, Road 11, Banani, Dhaka",
        district: "dhaka",
        city: "Dhaka",
        items: [
          {
            productId: "prd_01",
            productName: "Ultra 2 Titanium Smartwatch",
            slug: "ultra-2-titanium-smartwatch-amoled",
            imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
            price: 1850,
            quantity: 1,
            sku: "ULT-TITAN-02",
          },
        ],
        subtotal: 1850,
        shippingCharge: 60,
        total: 1910,
        platformCommission: 185,
        sellerPayable: 1665,
        paymentMethod: "cod",
        paymentStatus: "pending",
        fulfillmentStatus: FULFILLMENT_STATUSES.SHIPPED,
        courierProvider: "Steadfast",
        trackingNumber: "ST-BD-89210-DH",
        dispatchDate: "2026-03-01T10:30:00.000Z",
        createdAt: "2026-03-01T08:15:00.000Z",
      },
    ];

    this.reviews = [
      {
        id: "rev_01",
        productId: "prd_01",
        userName: "Fahim Shahriar",
        userCity: "Dhanmondi, Dhaka",
        rating: 5,
        verifiedPurchase: true,
        date: "3 days ago",
        comment: "Outstanding build quality! The titanium finish feels premium and the AMOLED screen is super sharp even under direct midday sunlight. Delivery was under 24 hours.",
        helpfulCount: 24,
      },
      {
        id: "rev_02",
        productId: "prd_01",
        userName: "Nafis Imtiaz",
        userCity: "GEC, Chittagong",
        rating: 5,
        verifiedPurchase: true,
        date: "1 week ago",
        comment: "Sound quality during Bluetooth calls is crisp. Fast wireless charging takes only ~45 minutes. Cash on delivery open box check was smooth.",
        helpfulCount: 16,
      },
    ];

    this.metaImportJobs = [
      {
        jobId: "job_meta_9812",
        sellerId: "str_01",
        provider: "meta",
        sourcePageName: "Apex Gadgets Official Page",
        sourceCatalogId: "cat_fb_384729104",
        status: "completed",
        total: 24,
        completed: 23,
        failed: 1,
        skipped: 0,
        startedAt: "2026-03-01T14:20:00.000Z",
        finishedAt: "2026-03-01T14:23:45.000Z",
      },
    ];

    this.ledgerEntries = [
      {
        id: "led_01",
        timestamp: "2026-03-01T08:15:00.000Z",
        type: "credit",
        account: "Commission Revenue",
        amount: 185,
        referenceType: "Order",
        referenceId: "ord_101",
        description: "10% Platform fee for Order #EL-2026-90812 (Apex Gadgets Lab)",
      },
      {
        id: "led_02",
        timestamp: "2026-03-01T08:15:00.000Z",
        type: "credit",
        account: "Seller Payable",
        amount: 1665,
        referenceType: "Order",
        referenceId: "ord_101",
        description: "Net payable escrow for Order #EL-2026-90812",
      },
    ];
  }

  // Generic Query Helpers
  find(collectionName, filter = {}) {
    const coll = this[collectionName] || [];
    return coll.filter((item) => {
      for (const [key, val] of Object.entries(filter)) {
        if (typeof val === "function") {
          if (!val(item[key])) return false;
        } else if (item[key] !== val) {
          return false;
        }
      }
      return true;
    });
  }

  findOne(collectionName, filter = {}) {
    const results = this.find(collectionName, filter);
    return results.length > 0 ? results[0] : null;
  }

  findById(collectionName, id) {
    const coll = this[collectionName] || [];
    return coll.find((item) => item.id === id) || null;
  }

  create(collectionName, data) {
    if (!this[collectionName]) this[collectionName] = [];
    const item = {
      id: data.id || `${collectionName.slice(0, 3)}_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...data,
    };
    this[collectionName].unshift(item);
    return item;
  }

  findByIdAndUpdate(collectionName, id, updateData) {
    const coll = this[collectionName] || [];
    const index = coll.findIndex((item) => item.id === id);
    if (index === -1) return null;
    coll[index] = {
      ...coll[index],
      ...updateData,
      updatedAt: new Date().toISOString(),
    };
    return coll[index];
  }

  findByIdAndDelete(collectionName, id) {
    const coll = this[collectionName] || [];
    const index = coll.findIndex((item) => item.id === id);
    if (index === -1) return null;
    const deleted = coll.splice(index, 1);
    return deleted[0];
  }
}

export const dataStore = new InMemoryDataStore();

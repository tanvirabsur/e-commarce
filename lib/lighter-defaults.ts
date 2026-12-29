import type {
  LighterBundleTiers,
  LighterCartCalculation,
  LighterCategory,
  LighterDatabase,
  LighterShippingConfig,
  LighterShippingZone,
} from "./lighter-types";

export const LIGHTER_CATEGORIES: LighterCategory[] = [
  "Brass & Oil",
  "Ultra-Slim",
  "Engraved Editions",
  "Gift Sets",
  "Stealth & Side-Flip",
];

export const LIGHTER_IMAGE_PRESETS = [
  { label: "Hero Flame (16:9)", url: "/lighter/hero-lighter.jpg" },
  { label: "Editorial Craft Box", url: "/lighter/editorial-craft.jpg" },
  { label: "Celestial Brass", url: "/lighter/prod-zodiac-brass.jpg" },
  { label: "Ultra-Slim Champagne", url: "/lighter/prod-ultraslim-gold.jpg" },
  { label: "Matte Stealth Side-Flip", url: "/lighter/prod-matte-stealth.jpg" },
  { label: "Roasted Walnut Bronze", url: "/lighter/prod-wood-grain.jpg" },
  { label: "Velvet Gift Set", url: "/lighter/prod-antique-giftset.jpg" },
  { label: "Heritage Trench Bronze", url: "/lighter/prod-butterfly-bronze.jpg" },
];

export const DEFAULT_LIGHTER_DB: LighterDatabase = {
  config: {
    isLive: true,
    brandName: "EMBER",
    brandSubtitle: "by Elyqor",
    monogram: "E",
    tagline: "Precision-milled pocket lighters & heritage carry.",
    accentColor: "#A4004F",
    announcementEnabled: true,
    announcementText:
      "Order 2: Free Delivery  ·  Order 3: ৳150 OFF + Free Delivery  ·  Order 4+: ৳200 OFF  ·  Pay with bKash: Extra 5% OFF",
    hero: {
      eyebrow: "SIGNATURE SERIES  ·  2026",
      headline: "Forged in Brass.\nBuilt to Ignite.",
      subheadline:
        "Refillable windproof oil lighters, ultra-slim brass cores, and velvet-boxed collector editions — checked open-box at your doorstep across Bangladesh.",
      ctaPrimaryText: "Explore Collection",
      ctaSecondaryText: "Build a Gift Set",
      imageUrl: "/lighter/hero-lighter.jpg",
      badgeNote: "Open-Box COD · 64 Districts",
    },
    editorial: {
      eyebrow: "ATELIER STANDARD",
      headline: "Weight you feel.\nA click you remember.",
      body: "Every piece passes a manual bench check before sealing — hinge snap, flint wheel tension, cotton core seating, and windproof chimney fit. Delivered inside matte presentation boxes ready to keep or gift.",
      imageUrl: "/lighter/editorial-craft.jpg",
      ctaText: "View Gift Sets",
      specs: [
        "Solid CNC Brass & Anodized Steel",
        "Refillable Kerosene / Oil Core",
        "Windproof Perforated Chimney",
        "Open-Box Doorstep Inspection",
      ],
    },
    bundleTiers: {
      freeDeliveryMinQty: 2,
      tier3MinQty: 3,
      tier3Discount: 150,
      tier4MinQty: 4,
      tier4Discount: 200,
      bkashDiscountPercent: 5,
    },
    shipping: {
      insideDhaka: 60,
      dhakaSubArea: 100,
      outsideDhaka: 120,
    },
    contact: {
      hotline: "+880 1805-999782",
      whatsapp: "8801805999782",
      email: "ember@elyqor.com",
      address: "House 21, Road 29, Rupnagar R/A, Mirpur, Dhaka-1216",
      tradeLicense: "TRAD/DNCC/014794/2025",
      facebookUrl: "https://facebook.com",
      instagramUrl: "https://instagram.com",
      youtubeUrl: "https://youtube.com",
    },
    footerStory:
      "A dedicated pocket lighter house under Elyqor Studio. Refillable brass oil lighters, ultra-slim silhouettes, and collector gift boxes delivered nationwide with Cash on Delivery inspection.",
    updatedAt: "2026-12-30T00:00:00.000Z",
  },
  products: [
    {
      id: "ltr_01",
      slug: "zorro-z3-celestial-compass-engraved-brass",
      name: "ZORRO Z3-8005 Celestial Compass Engraved Lighter",
      brand: "ZORRO",
      category: "Engraved Editions",
      finish: "Antique Brushed Brass",
      fuelType: "Refillable Oil / Kerosene",
      dimensions: "57 × 38 × 13 mm",
      weight: "74 g",
      price: 1690,
      compareAtPrice: 2150,
      stock: 18,
      sku: "EMB-ZR-8005",
      badge: "Best Seller",
      description:
        "Deep-relief geometric compass engraving carved directly into a heavy solid brass shell. Paired with a tight-tolerance hinge for the signature resonant snap and a windproof 16-hole chimney.",
      features: [
        "Deep CNC relief engraving with aged patina",
        "Heavy solid brass windproof housing",
        "Includes matte velvet presentation box",
        "Uses standard replaceable flints & wicks",
      ],
      imageUrl: "/lighter/prod-zodiac-brass.jpg",
      gallery: ["/lighter/prod-zodiac-brass.jpg", "/lighter/editorial-craft.jpg"],
      isFeatured: true,
      isActive: true,
      rating: 4.9,
      reviewCount: 46,
      createdAt: "2026-11-10T10:00:00.000Z",
      updatedAt: "2026-12-20T10:00:00.000Z",
    },
    {
      id: "ltr_02",
      slug: "zorro-fortune-ultra-slim-6mm-brass",
      name: "ZORRO Fortune Ultra-Slim 6mm Brass Core",
      brand: "ZORRO",
      category: "Ultra-Slim",
      finish: "Satin Champagne Gold",
      fuelType: "Refillable Oil / Kerosene",
      dimensions: "62 × 34 × 6 mm",
      weight: "42 g",
      price: 1450,
      compareAtPrice: 1850,
      stock: 24,
      sku: "EMB-ZR-SLIM6",
      badge: "Limited",
      description:
        "Engineered for tailored pockets without bulk. At just 6mm thin, the satin-brushed champagne brass chassis hides a sealed oil reservoir that slows evaporation between refills.",
      features: [
        "Razor-thin 6mm brushed brass silhouette",
        "Sealed bottom screw cap to retain fuel",
        "Precision knurled spark wheel",
        "Velvet sleeve & spare flint pack included",
      ],
      imageUrl: "/lighter/prod-ultraslim-gold.jpg",
      gallery: ["/lighter/prod-ultraslim-gold.jpg"],
      isFeatured: true,
      isActive: true,
      rating: 4.9,
      reviewCount: 38,
      createdAt: "2026-11-14T10:00:00.000Z",
      updatedAt: "2026-12-21T10:00:00.000Z",
    },
    {
      id: "ltr_03",
      slug: "zorro-cz5-matte-stealth-side-flip",
      name: "ZORRO CZ5 Matte Stealth Side-Flip Lighter",
      brand: "ZORRO",
      category: "Stealth & Side-Flip",
      finish: "Bead-Blasted Obsidian Black",
      fuelType: "Refillable Oil / Kerosene",
      dimensions: "60 × 36 × 12 mm",
      weight: "68 g",
      price: 1590,
      compareAtPrice: 1990,
      stock: 15,
      sku: "EMB-ZR-CZ5B",
      badge: "New",
      description:
        "Architectural matte-black anodized steel body with crisp chamfered bevels and a smooth thumb-roll side-flip ignition. Fingerprint resistant finish tuned for everyday carry.",
      features: [
        "Bead-blasted matte obsidian finish",
        "Chamfered gunmetal edges & exposed screw detailing",
        "Smooth single-hand side-flip roller action",
        "Anti-leak gasketed refill chamber",
      ],
      imageUrl: "/lighter/prod-matte-stealth.jpg",
      gallery: ["/lighter/prod-matte-stealth.jpg"],
      isFeatured: true,
      isActive: true,
      rating: 4.8,
      reviewCount: 29,
      createdAt: "2026-11-22T10:00:00.000Z",
      updatedAt: "2026-12-22T10:00:00.000Z",
    },
    {
      id: "ltr_04",
      slug: "honest-roasted-walnut-oil-lighter",
      name: "HONEST Roasted Walnut Inlay Refillable Lighter",
      brand: "HONEST",
      category: "Brass & Oil",
      finish: "Dark Walnut & Brushed Bronze",
      fuelType: "Refillable Oil / Kerosene",
      dimensions: "58 × 37 × 13 mm",
      weight: "61 g",
      price: 1350,
      compareAtPrice: 1690,
      stock: 20,
      sku: "EMB-HN-WLN04",
      badge: "",
      description:
        "Natural roasted walnut wood panels inlaid seamlessly into a warm brushed bronze frame. Develops a richer luster over months of daily pocket use.",
      features: [
        "Authentic dark walnut timber inlay",
        "Warm brushed bronze protective frame",
        "Reliable brass flint wheel & cotton wick",
        "Presented in rigid kraft-and-foam box",
      ],
      imageUrl: "/lighter/prod-wood-grain.jpg",
      gallery: ["/lighter/prod-wood-grain.jpg"],
      isFeatured: false,
      isActive: true,
      rating: 4.8,
      reviewCount: 31,
      createdAt: "2026-11-25T10:00:00.000Z",
      updatedAt: "2026-12-22T10:00:00.000Z",
    },
    {
      id: "ltr_05",
      slug: "vintage-engraved-oil-lighter-gift-set",
      name: "Vintage Engraved Oil Lighter Collector Gift Set",
      brand: "ELYQOR ATELIER",
      category: "Gift Sets",
      finish: "Antique Copper Bronze",
      fuelType: "Refillable Oil / Kerosene",
      dimensions: "Box: 145 × 110 × 42 mm",
      weight: "215 g (Complete Set)",
      price: 2190,
      compareAtPrice: 2850,
      stock: 12,
      sku: "EMB-EQ-GIFT05",
      badge: "Gift Box",
      description:
        "Our flagship gifting edition. Includes the hand-engraved antique bronze flip lighter paired with a matching brushed brass mini fuel canister inside an espresso velvet case.",
      features: [
        "Engraved antique bronze windproof lighter",
        "Matching CNC brass mini fuel canister",
        "Espresso velvet-lined rigid gift case",
        "Extra flint vial & braided cotton wick",
      ],
      imageUrl: "/lighter/prod-antique-giftset.jpg",
      gallery: ["/lighter/prod-antique-giftset.jpg", "/lighter/editorial-craft.jpg"],
      isFeatured: true,
      isActive: true,
      rating: 5.0,
      reviewCount: 54,
      createdAt: "2026-12-01T10:00:00.000Z",
      updatedAt: "2026-12-24T10:00:00.000Z",
    },
    {
      id: "ltr_06",
      slug: "romende-heritage-trench-bronze-lighter",
      name: "ROMENDE Heritage Trench Spring-Lever Lighter",
      brand: "ROMENDE",
      category: "Brass & Oil",
      finish: "Weathered Solid Bronze",
      fuelType: "Refillable Kerosene / Oil",
      dimensions: "66 × 28 × 14 mm",
      weight: "79 g",
      price: 1790,
      compareAtPrice: 2290,
      stock: 9,
      sku: "EMB-RM-TRN06",
      badge: "Limited",
      description:
        "Inspired by classic mid-century trench lighters with an exposed spring lever arm, tactile knurled spark roller, and airtight sliding sleeve that extinguishes cleanly on close.",
      features: [
        "Exposed spring-lever mechanical arm",
        "Solid bronze body with antique patina",
        "Wind-shielded vertical chimney collar",
        "Collector foam display case included",
      ],
      imageUrl: "/lighter/prod-butterfly-bronze.jpg",
      gallery: ["/lighter/prod-butterfly-bronze.jpg"],
      isFeatured: false,
      isActive: true,
      rating: 4.9,
      reviewCount: 22,
      createdAt: "2026-12-04T10:00:00.000Z",
      updatedAt: "2026-12-24T10:00:00.000Z",
    },
    {
      id: "ltr_07",
      slug: "zorro-z865-artisan-slim-pocket-brass",
      name: "ZORRO Z865 Artisan Engraved Slim Pocket Lighter",
      brand: "ZORRO",
      category: "Ultra-Slim",
      finish: "Burnished Gold Brass",
      fuelType: "Refillable Oil / Kerosene",
      dimensions: "61 × 35 × 7 mm",
      weight: "46 g",
      price: 1290,
      compareAtPrice: 1650,
      stock: 28,
      sku: "EMB-ZR-865G",
      badge: "",
      description:
        "A balanced daily pocket piece combining a slim 7mm brass profile with subtle etched detailing. Built to slip effortlessly beside a leather cardholder.",
      features: [
        "Slim 7mm pocket-friendly brass chassis",
        "Low-evaporation base gasket seal",
        "Crisp single-flick wheel strike",
        "Ships dry & inspected for courier safety",
      ],
      imageUrl: "/lighter/prod-ultraslim-gold.jpg",
      gallery: ["/lighter/prod-ultraslim-gold.jpg", "/lighter/prod-zodiac-brass.jpg"],
      isFeatured: false,
      isActive: true,
      rating: 4.7,
      reviewCount: 19,
      createdAt: "2026-12-08T10:00:00.000Z",
      updatedAt: "2026-12-25T10:00:00.000Z",
    },
    {
      id: "ltr_08",
      slug: "elyqor-atelier-heirloom-gift-edition",
      name: "Elyqor Atelier Brass & Flint Box Edition",
      brand: "ELYQOR ATELIER",
      category: "Gift Sets",
      finish: "Aged Brass & Matte Velvet",
      fuelType: "Refillable Oil / Kerosene",
      dimensions: "Box: 150 × 115 × 44 mm",
      weight: "240 g (Complete Set)",
      price: 2490,
      compareAtPrice: 3100,
      stock: 7,
      sku: "EMB-EQ-ATEL08",
      badge: "Gift Box",
      description:
        "Numbered seasonal gift box assembling our engraved antique brass lighter, spare machined flint tube, braided cotton wick spool, and handwritten inspection card.",
      features: [
        "Full heirloom desk & gifting kit",
        "Spare brass flint canister + braided wick",
        "Hand-calibrated lid tension & windguard",
        "Double-sleeved matte gift box",
      ],
      imageUrl: "/lighter/editorial-craft.jpg",
      gallery: ["/lighter/editorial-craft.jpg", "/lighter/prod-antique-giftset.jpg"],
      isFeatured: true,
      isActive: true,
      rating: 5.0,
      reviewCount: 17,
      createdAt: "2026-12-12T10:00:00.000Z",
      updatedAt: "2026-12-26T10:00:00.000Z",
    },
  ],
  orders: [
    {
      id: "ord_ltr_1001",
      orderNumber: "EMB-2026-1001",
      customerName: "Rafiqul Islam",
      customerPhone: "01718-445566",
      district: "Dhaka",
      shippingZone: "inside_dhaka",
      deliveryAddress: "House 14, Road 7, Dhanmondi, Dhaka",
      paymentMethod: "bkash",
      bkashTrxId: "BKS92KD81M",
      items: [
        {
          productId: "ltr_05",
          name: "Vintage Engraved Oil Lighter Collector Gift Set",
          brand: "ELYQOR ATELIER",
          sku: "EMB-EQ-GIFT05",
          imageUrl: "/lighter/prod-antique-giftset.jpg",
          price: 2190,
          quantity: 1,
        },
        {
          productId: "ltr_03",
          name: "ZORRO CZ5 Matte Stealth Side-Flip Lighter",
          brand: "ZORRO",
          sku: "EMB-ZR-CZ5B",
          imageUrl: "/lighter/prod-matte-stealth.jpg",
          price: 1590,
          quantity: 1,
        },
      ],
      itemCount: 2,
      subtotal: 3780,
      bundleDiscount: 0,
      bkashDiscount: 189,
      shippingCharge: 0,
      total: 3591,
      status: "shipped",
      courierProvider: "Steadfast",
      trackingNumber: "SF-EMB-88412",
      createdAt: "2026-12-26T14:20:00.000Z",
      updatedAt: "2026-12-27T09:15:00.000Z",
    },
    {
      id: "ord_ltr_1002",
      orderNumber: "EMB-2026-1002",
      customerName: "Farhan Chowdhury",
      customerPhone: "01819-772211",
      district: "Chattogram",
      shippingZone: "outside_dhaka",
      deliveryAddress: "Flat 4B, Nasirabad Housing Society, Chattogram",
      paymentMethod: "cod",
      items: [
        {
          productId: "ltr_01",
          name: "ZORRO Z3-8005 Celestial Compass Engraved Lighter",
          brand: "ZORRO",
          sku: "EMB-ZR-8005",
          imageUrl: "/lighter/prod-zodiac-brass.jpg",
          price: 1690,
          quantity: 1,
        },
      ],
      itemCount: 1,
      subtotal: 1690,
      bundleDiscount: 0,
      bkashDiscount: 0,
      shippingCharge: 120,
      total: 1810,
      status: "confirmed",
      courierProvider: "Pathao",
      trackingNumber: "PT-EMB-44903",
      createdAt: "2026-12-28T18:40:00.000Z",
      updatedAt: "2026-12-29T08:00:00.000Z",
    },
  ],
  reviews: [
    {
      id: "rev_01",
      name: "Nafis Rahman",
      city: "Banani, Dhaka",
      productName: "ZORRO Z3-8005 Celestial Compass",
      rating: 5,
      comment:
        "The weight in hand immediately separates it from cheap market lighters. Crisp metallic click and deep engraving — came properly sealed inside a velvet box.",
      verified: true,
      date: "Dec 2026",
      isVisible: true,
    },
    {
      id: "rev_02",
      name: "Tanmoy Sen",
      city: "GEC Circle, Chattogram",
      productName: "Vintage Engraved Collector Gift Set",
      rating: 5,
      comment:
        "Ordered as a birthday gift with the mini brass canister. Delivery arrived in 48 hours and I checked it open-box before paying. Presentation looks far above its price.",
      verified: true,
      date: "Dec 2026",
      isVisible: true,
    },
    {
      id: "rev_03",
      name: "Arifuzzaman Khan",
      city: "Zindabazar, Sylhet",
      productName: "ZORRO Fortune Ultra-Slim 6mm",
      rating: 5,
      comment:
        "Fits right beside my card wallet without bulging. Took 2 lighters to unlock free delivery and both spark on the first roll.",
      verified: true,
      date: "Nov 2026",
      isVisible: true,
    },
    {
      id: "rev_04",
      name: "Shadman Sakib",
      city: "Uttara, Dhaka",
      productName: "ZORRO CZ5 Matte Stealth Side-Flip",
      rating: 4,
      comment:
        "Matte obsidian finish doesn't smudge easily and the side-flip roller feels super solid. Just remember to pick up Zippo/Ronson fluid separately since it ships dry.",
      verified: true,
      date: "Nov 2026",
      isVisible: true,
    },
  ],
};

export function calculateLighterTotals(
  items: Array<{ price: number; quantity: number }>,
  tiers: LighterBundleTiers,
  shipping: LighterShippingConfig,
  shippingZone: LighterShippingZone,
  paymentMethod: "cod" | "bkash"
): LighterCartCalculation {
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  let bundleDiscount = 0;
  let bundleLabel: string | null = null;
  if (itemCount >= tiers.tier4MinQty) {
    bundleDiscount = tiers.tier4Discount;
    bundleLabel = `${tiers.tier4MinQty}+ Item Bundle (-৳${tiers.tier4Discount})`;
  } else if (itemCount >= tiers.tier3MinQty) {
    bundleDiscount = tiers.tier3Discount;
    bundleLabel = `${tiers.tier3MinQty} Item Bundle (-৳${tiers.tier3Discount})`;
  }

  const isFreeDelivery = itemCount >= tiers.freeDeliveryMinQty;
  const baseShipping =
    shippingZone === "inside_dhaka"
      ? shipping.insideDhaka
      : shippingZone === "dhaka_sub"
        ? shipping.dhakaSubArea
        : shipping.outsideDhaka;
  const shippingCharge = itemCount === 0 || isFreeDelivery ? 0 : baseShipping;

  const afterBundle = Math.max(0, subtotal - bundleDiscount);
  const bkashDiscount =
    paymentMethod === "bkash"
      ? Math.round((afterBundle * tiers.bkashDiscountPercent) / 100)
      : 0;

  const total = Math.max(0, afterBundle - bkashDiscount + shippingCharge);

  let nextPerkText: string | null = null;
  if (itemCount > 0 && itemCount < tiers.freeDeliveryMinQty) {
    const needed = tiers.freeDeliveryMinQty - itemCount;
    nextPerkText = `Add ${needed} more to unlock Free Delivery`;
  } else if (itemCount >= tiers.freeDeliveryMinQty && itemCount < tiers.tier3MinQty) {
    const needed = tiers.tier3MinQty - itemCount;
    nextPerkText = `Add ${needed} more for ৳${tiers.tier3Discount} OFF + Free Delivery`;
  } else if (itemCount >= tiers.tier3MinQty && itemCount < tiers.tier4MinQty) {
    const needed = tiers.tier4MinQty - itemCount;
    nextPerkText = `Add ${needed} more for ৳${tiers.tier4Discount} OFF + Free Delivery`;
  }

  return {
    itemCount,
    subtotal,
    bundleDiscount,
    bundleLabel,
    bkashDiscount,
    shippingCharge,
    isFreeDelivery,
    total,
    nextPerkText,
  };
}

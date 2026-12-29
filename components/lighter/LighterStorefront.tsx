"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Search,
  X,
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  Package,
  Truck,
  Flame,
  Star,
  Check,
  Menu,
  SlidersHorizontal,
  Eye,
} from "lucide-react";
import { LIGHTER_CATEGORIES, calculateLighterTotals } from "@/lib/lighter-defaults";
import type {
  LighterCategory,
  LighterProduct,
  LighterReview,
  LighterStoreConfig,
} from "@/lib/lighter-types";
import { Reveal, ScrollProgressBar, useScrollY } from "./LighterMotion";
import { useLighter } from "./LighterProvider";
import LighterQuickView from "./LighterQuickView";
import LighterSubFooter from "./LighterSubFooter";

interface InitialData {
  config: LighterStoreConfig;
  products: LighterProduct[];
  reviews: LighterReview[];
}

export default function LighterStorefront({ initialData }: { initialData: InitialData }) {
  const { config: ctxConfig, bagCount, addToBag, orderNow, openCart } = useLighter();
  const [config, setConfig] = useState<LighterStoreConfig>(initialData.config);
  const [products, setProducts] = useState<LighterProduct[]>(initialData.products);
  const [reviews, setReviews] = useState<LighterReview[]>(initialData.reviews);
  const scrollY = useScrollY();
  const isScrolled = scrollY > 44;

  // Keep config synced with provider + fresh server read
  useEffect(() => {
    setConfig(ctxConfig);
  }, [ctxConfig]);

  useEffect(() => {
    let active = true;
    fetch("/api/lighter/config", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (!active || !data?.config) return;
        setConfig(data.config);
        if (Array.isArray(data.products)) setProducts(data.products);
        if (Array.isArray(data.reviews)) setReviews(data.reviews);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"featured" | "price_asc" | "price_desc">("featured");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<LighterProduct | null>(null);
  const [bundlePicks, setBundlePicks] = useState<string[]>([]);

  const accent = config.accentColor || "#A4004F";
  const heroHighlight = "#FF7AB5";

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => p.isActive);
    if (activeCategory !== "All") {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.finish.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (sortBy === "price_asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price_desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else {
      list = [...list].sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }
    return list;
  }, [products, activeCategory, searchQuery, sortBy]);

  const bundleSelectedProducts = useMemo(
    () => products.filter((p) => bundlePicks.includes(p.id) && p.stock > 0),
    [products, bundlePicks]
  );

  const bundlePreview = useMemo(
    () =>
      calculateLighterTotals(
        bundleSelectedProducts.map((p) => ({ price: p.price, quantity: 1 })),
        config.bundleTiers,
        config.shipping,
        "inside_dhaka",
        "cod"
      ),
    [bundleSelectedProducts, config.bundleTiers, config.shipping]
  );

  const bundleProgressPct = Math.min(
    100,
    (bundlePreview.itemCount / Math.max(1, config.bundleTiers.tier4MinQty)) * 100
  );

  const toggleBundlePick = (id: string) => {
    setBundlePicks((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const addBundleToBag = () => {
    if (bundleSelectedProducts.length === 0) return;
    bundleSelectedProducts.forEach((p) => addToBag(p, 1));
    setBundlePicks([]);
    openCart();
  };

  const headlineLines = (config.hero.headline || "Forged in Brass.\nBuilt to Ignite.").split("\n");
  const editorialLines = (config.editorial.headline || "Weight you feel.\nA click you remember.").split("\n");

  const jumpToCategory = (category: string) => {
    setActiveCategory(category);
    const el = document.getElementById("collection");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const marqueeItems = [
    "SOLID CNC BRASS",
    "OPEN-BOX COD INSPECTION",
    `BUY ${config.bundleTiers.freeDeliveryMinQty}: FREE DELIVERY`,
    `BUY ${config.bundleTiers.tier3MinQty}: ${config.bundleTiers.tier3Discount} TK OFF`,
    `BKASH: EXTRA ${config.bundleTiers.bkashDiscountPercent}% OFF`,
    "VELVET GIFT PACKAGING",
    "64-DISTRICT DISPATCH",
    "HAND-CALIBRATED HINGE",
  ];

  const heroParallax = Math.min(120, scrollY * 0.22);

  if (!config.isLive) {
    return (
      <div
        className="min-h-screen bg-[#FAF9F7] text-[#111011] flex items-center justify-center p-6 text-center"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        <div className="max-w-md space-y-6 border border-[#E4DDD0] bg-[#FFFFFF] p-12 shadow-xl">
          <div
            className="w-12 h-12 mx-auto flex items-center justify-center border-2 text-xl font-bold"
            style={{
              borderColor: accent,
              color: accent,
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            {config.monogram || "E"}
          </div>
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.28em] font-bold" style={{ color: accent }}>
              {config.brandName} {config.brandSubtitle}
            </p>
            <h1
              className="text-3xl font-bold tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Curating the Next Drop
            </h1>
            <p className="text-xs text-[#6B6255] leading-relaxed">
              Our storefront is temporarily paused for inventory updates. Reach us directly on{" "}
              <span className="text-[#111011] font-bold">{config.contact.hotline}</span>.
            </p>
          </div>
          <div className="flex flex-col gap-2.5">
            <Link
              href="/admin/lighter"
              className="py-3 text-[11px] uppercase tracking-[0.2em] font-bold text-[#FFFFFF] ember-btn-sheen"
              style={{ backgroundColor: accent }}
            >
              Manage in Dashboard
            </Link>
            <Link
              href="/"
              className="py-3 border border-[#DCD4C6] text-[11px] uppercase tracking-[0.2em] font-semibold text-[#5F574B] hover:text-[#111011]"
            >
              Return to Elyqor Studio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-[#FAF9F7] text-[#111011] antialiased overflow-x-clip"
      style={{ fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      <ScrollProgressBar color={accent} />

      {/* 1. Announcement Bar (Smooth single-line marquee on mobile, centered on desktop) */}
      {config.announcementEnabled && config.announcementText && (
        <div
          className="relative z-40 w-full py-2.5 overflow-hidden text-[10px] sm:text-[11px] tracking-[0.16em] uppercase font-semibold"
          style={{ backgroundColor: "#111011", color: "#F6F2F4" }}
        >
          {/* Mobile Marquee */}
          <div className="flex md:hidden ember-announce-track">
            {[0, 1].map((dup) => (
              <span key={dup} className="flex items-center whitespace-nowrap pr-10">
                <span style={{ color: heroHighlight }} className="mr-2.5">
                  ◆
                </span>
                {config.announcementText}
              </span>
            ))}
          </div>

          {/* Desktop Centered */}
          <div className="hidden md:block px-4 text-center">
            <span style={{ color: heroHighlight }} className="mr-2">
              ◆
            </span>
            {config.announcementText}
          </div>
        </div>
      )}

      {/* 2. Adaptive Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ember-ease ${
          isScrolled
            ? "bg-[#FFFFFF]/95 backdrop-blur-xl border-b border-[#E6DFE2] shadow-[0_10px_35px_-22px_rgba(17,16,17,0.28)]"
            : "bg-[#FAF9F7]/92 backdrop-blur-md border-b border-[#E8E2DC]"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 h-16 sm:h-[76px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-1.5 text-[#221F21]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <a href="#top" className="flex items-center gap-3 group">
              <div
                className="w-9 h-9 flex items-center justify-center border-2 text-base font-bold transition duration-300 group-hover:bg-[#A4004F] group-hover:text-white"
                style={{
                  borderColor: accent,
                  color: accent,
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                {config.monogram || "E"}
              </div>
              <div className="leading-none">
                <span
                  className="block text-lg sm:text-xl tracking-[0.18em] font-bold uppercase text-[#111011]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {config.brandName}
                </span>
                <span className="block text-[9px] tracking-[0.26em] uppercase text-[#7A7175] mt-1 font-medium">
                  {config.brandSubtitle}
                </span>
              </div>
            </a>
          </div>

          <nav className="hidden lg:flex items-center gap-9 text-[11px] uppercase tracking-[0.2em] text-[#4C4548] font-semibold">
            <a href="#collection" className="ember-link-underline hover:text-[#111011] transition">
              Collection
            </a>
            <Link href="/lighter/gift-sets" className="ember-link-underline hover:text-[#111011] transition">
              Gift Sets
            </Link>
            <Link href="/lighter/care-guide" className="ember-link-underline hover:text-[#111011] transition">
              Care Guide
            </Link>
            <a href="#bundle" className="ember-link-underline hover:text-[#111011] transition">
              Bundle
            </a>
            <Link href="/lighter/track" className="ember-link-underline hover:text-[#111011] transition">
              Track Order
            </Link>
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              className="p-2 text-[#332E30] hover:text-[#A4004F] transition"
              aria-label="Search lighters"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={openCart}
              className="ember-btn-sheen flex items-center gap-2.5 py-2.5 px-4 bg-[#111011] hover:bg-[#A4004F] transition-colors duration-300 text-[11px] uppercase tracking-[0.18em] text-white font-bold"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Bag</span>
              <span className="min-w-[18px] h-[18px] px-1 flex items-center justify-center text-[10px] font-bold tabular-nums bg-white text-[#111011]">
                {bagCount}
              </span>
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-[#E6DFE2] bg-[#FFFFFF] ember-fade-up">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-3.5 flex items-center gap-3">
              <Search className="w-4 h-4" style={{ color: accent }} />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  const el = document.getElementById("collection");
                  if (el && e.target.value.length === 1) {
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                placeholder="Search by model, brand (ZORRO, HONEST), or finish..."
                className="flex-1 bg-transparent text-sm text-[#111011] placeholder:text-[#9C9296] focus:outline-none font-medium"
              />
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSearchOpen(false);
                }}
                className="p-1 text-[#7A7175] hover:text-[#111011]"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-[#111011]/55 backdrop-blur-xs" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative z-10 w-80 max-w-[85vw] bg-[#FAF9F7] border-r border-[#E4DDD0] h-full p-7 flex flex-col justify-between">
            <div className="space-y-8">
              <div className="flex items-center justify-between pb-4 border-b border-[#E4DDD0]">
                <span
                  className="text-xl tracking-[0.18em] uppercase font-bold"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: accent }}
                >
                  {config.brandName}
                </span>
                <button type="button" onClick={() => setMobileMenuOpen(false)} className="p-1 text-[#6F6669]">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex flex-col gap-5 text-sm uppercase tracking-[0.18em] text-[#1D1A1C] font-bold">
                <a href="#collection" onClick={() => setMobileMenuOpen(false)}>
                  Collection
                </a>
                <Link href="/lighter/gift-sets" onClick={() => setMobileMenuOpen(false)}>
                  Gift Sets
                </Link>
                <Link href="/lighter/care-guide" onClick={() => setMobileMenuOpen(false)}>
                  Care Guide
                </Link>
                <a href="#bundle" onClick={() => setMobileMenuOpen(false)}>
                  Bundle Builder
                </a>
                <Link href="/lighter/track" onClick={() => setMobileMenuOpen(false)}>
                  Track Order
                </Link>
              </nav>
            </div>
            <div className="pt-4 border-t border-[#E4DDD0] space-y-2 text-xs text-[#6F6669]">
              <Link href="/" className="block hover:text-[#111011] font-semibold">
                ← Back to Elyqor Studio
              </Link>
              <p className="font-mono">{config.contact.hotline}</p>
            </div>
          </div>
        </div>
      )}

      {/* 3. Monumental Full-Bleed Hero */}
      <section
        id="top"
        className="relative w-full min-h-[82vh] lg:min-h-[90vh] flex flex-col justify-between overflow-hidden bg-[#0E0C0C]"
      >
        <div
          className="absolute inset-0 will-change-transform"
          style={{ transform: `translate3d(0, ${heroParallax}px, 0)` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={config.hero.imageUrl || "/lighter/hero-lighter.jpg"}
            alt={`${config.brandName} flagship brass oil lighter`}
            className="w-full h-full object-cover object-[72%_center] sm:object-right ember-hero-drift"
          />
        </div>

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(12,10,11,0.92) 0%, rgba(12,10,11,0.72) 40%, rgba(12,10,11,0.18) 70%, rgba(12,10,11,0.10) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44 pointer-events-none"
          style={{
            background: "linear-gradient(to top, rgba(12,10,11,0.88) 0%, rgba(12,10,11,0) 100%)",
          }}
        />

        <div className="h-8" />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-14 lg:py-20">
          <div className="max-w-2xl space-y-6">
            <div className="flex items-center gap-3 ember-fade-up" style={{ animationDelay: "120ms" }}>
              <span className="h-[2px] w-10" style={{ backgroundColor: heroHighlight }} />
              <p className="text-[11px] uppercase tracking-[0.32em] font-bold" style={{ color: heroHighlight }}>
                {config.hero.eyebrow}
              </p>
            </div>

            <h1
              className="text-5xl sm:text-6xl lg:text-[82px] font-bold leading-[0.98] tracking-[-0.038em] text-[#FFFFFF]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {headlineLines.map((line, i) => (
                <span key={i} className="block overflow-hidden pb-1">
                  <span className="ember-mask-line" style={{ animationDelay: `${200 + i * 140}ms` }}>
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            <p
              className="text-[14px] sm:text-[16px] text-[#E6DEE2] leading-[1.7] max-w-lg font-normal ember-fade-up"
              style={{ animationDelay: "480ms" }}
            >
              {config.hero.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-3 ember-fade-up" style={{ animationDelay: "600ms" }}>
              <a
                href="#collection"
                className="ember-btn-sheen px-8 py-4 text-[11px] uppercase tracking-[0.22em] font-bold text-white inline-flex items-center gap-2.5 transition hover:opacity-95 shadow-xl"
                style={{ backgroundColor: accent }}
              >
                <span>{config.hero.ctaPrimaryText}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/lighter/gift-sets"
                className="px-8 py-4 border border-white/50 hover:border-white hover:bg-white hover:text-[#111011] text-[11px] uppercase tracking-[0.22em] font-bold text-white backdrop-blur-xs transition duration-300"
              >
                {config.hero.ctaSecondaryText}
              </Link>
            </div>
          </div>
        </div>

        <div className="relative z-10 w-full border-t border-white/15 bg-black/25 backdrop-blur-xs">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-4 flex items-center justify-between gap-4 text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-white/80 font-semibold">
            <div className="flex items-center gap-6 sm:gap-10 flex-wrap">
              <span>{config.hero.badgeNote || "Open-Box COD · 64 Districts"}</span>
              <span className="hidden md:inline text-white/40">|</span>
              <span className="hidden md:inline">
                {products.filter((p) => p.isActive).length} Curated Editions
              </span>
              <span className="hidden lg:inline text-white/40">|</span>
              <span className="hidden lg:inline">24–48h Dispatch</span>
            </div>
            <a href="#collection" className="hidden sm:flex items-center gap-3 hover:text-white transition">
              <span>Scroll</span>
              <span className="w-[1px] h-6 bg-white/30 relative overflow-hidden">
                <span className="absolute inset-0 ember-scroll-line" style={{ backgroundColor: heroHighlight }} />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. Seamless Kinetic Marquee */}
      <div className="ember-marquee-wrap w-full bg-[#111011] text-[#FAF9F7] border-b border-[#252123] overflow-hidden py-4">
        <div className="ember-marquee-track">
          {[...marqueeItems, ...marqueeItems].map((text, idx) => (
            <span
              key={idx}
              className="flex items-center gap-8 pr-8 text-[11px] font-bold uppercase tracking-[0.28em] whitespace-nowrap"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <span>{text}</span>
              <span className="text-[9px]" style={{ color: heroHighlight }}>
                ◆
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* 5. Elevated Offer Perks Matrix */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-14">
        <Reveal>
          <div className="bg-[#FFFFFF] border border-[#E4DDDF] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#EAE4E6]">
            {[
              {
                num: `0${config.bundleTiers.freeDeliveryMinQty}`,
                label: "ITEMS",
                title: "Free Delivery",
                desc: "Nationwide inside & outside Dhaka",
              },
              {
                num: `0${config.bundleTiers.tier3MinQty}`,
                label: "ITEMS",
                title: `${config.bundleTiers.tier3Discount} Tk Off`,
                desc: "Plus complimentary courier delivery",
              },
              {
                num: `0${config.bundleTiers.tier4MinQty}+`,
                label: "ITEMS",
                title: `${config.bundleTiers.tier4Discount} Tk Off`,
                desc: "Collector bundle + free delivery",
              },
              {
                num: `${config.bundleTiers.bkashDiscountPercent}%`,
                label: "BKASH",
                title: "Extra Savings",
                desc: "Instant discount at bag checkout",
              },
            ].map((perk, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 flex flex-col justify-between gap-4 hover:bg-[#FAF7F8] transition-colors duration-300"
              >
                <div className="flex items-baseline justify-between">
                  <span
                    className="text-4xl sm:text-5xl font-bold tracking-tighter tabular-nums"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", color: accent }}
                  >
                    {perk.num}
                  </span>
                  <span className="text-[10px] tracking-[0.26em] uppercase text-[#8A8084] font-bold">
                    {perk.label}
                  </span>
                </div>
                <div>
                  <p className="text-lg font-bold text-[#111011] tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {perk.title}
                  </p>
                  <p className="text-xs text-[#6E6568] mt-0.5">{perk.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 6. Signature Series Trio */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-20 sm:pt-24">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] font-bold" style={{ color: accent }}>
                House Editions
              </p>
              <h2
                className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111011] mt-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Explore by Series
              </h2>
            </div>
            <p className="text-xs text-[#6E6568] uppercase tracking-[0.2em] font-semibold">03 Curated Lines</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              index: "01",
              category: "Engraved Editions" as LighterCategory,
              title: "Engraved Brass",
              sub: "Deep-relief heritage shells",
              image: "/lighter/prod-zodiac-brass.jpg",
            },
            {
              index: "02",
              category: "Ultra-Slim" as LighterCategory,
              title: "Ultra-Slim 6mm",
              sub: "Tailored pocket silhouettes",
              image: "/lighter/prod-ultraslim-gold.jpg",
            },
            {
              index: "03",
              category: "Gift Sets" as LighterCategory,
              title: "Collector Boxes",
              sub: "Velvet-cased with fuel canisters",
              image: "/lighter/prod-antique-giftset.jpg",
            },
          ].map((tile, i) => (
            <Reveal key={tile.category} delay={i * 100}>
              <button
                type="button"
                onClick={() => jumpToCategory(tile.category)}
                className="group relative w-full aspect-[3/4] overflow-hidden border border-[#E4DDDF] text-left bg-[#121011] block"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={tile.image}
                  alt={tile.title}
                  className="w-full h-full object-cover transition duration-1000 ember-ease group-hover:scale-[1.07]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(12,10,11,0.92) 0%, rgba(12,10,11,0.22) 55%, rgba(12,10,11,0.08) 100%)",
                  }}
                />
                <span
                  className="absolute top-5 left-5 text-xs font-bold tracking-[0.26em] text-white/75"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {tile.index}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-7 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.26em] font-bold" style={{ color: heroHighlight }}>
                      {tile.sub}
                    </p>
                    <h3
                      className="text-3xl font-bold text-[#FFFFFF] mt-1 tracking-tight"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {tile.title}
                    </h3>
                  </div>
                  <span className="w-11 h-11 flex items-center justify-center border border-white/30 text-white shrink-0 transition duration-500 ember-ease group-hover:bg-[#A4004F] group-hover:border-[#A4004F] group-hover:rotate-45">
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 7. Museum-Grade Collection Grid (Links to Full Product Pages!) */}
      <section id="collection" className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-24 sm:py-28">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E2DADE]">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.3em] font-bold" style={{ color: accent }}>
                Curated Archive
              </p>
              <h2
                className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.035em] text-[#111011] leading-none"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                The Lighter Collection
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex items-center gap-2 border border-[#D8CFD3] bg-[#FFFFFF] px-3.5 py-2.5 text-[11px] text-[#4C4548]">
                <SlidersHorizontal className="w-3.5 h-3.5" style={{ color: accent }} />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="bg-transparent focus:outline-none text-[#111011] uppercase tracking-[0.14em] cursor-pointer font-bold"
                >
                  <option value="featured">Featured</option>
                  <option value="price_asc">Price: Low → High</option>
                  <option value="price_desc">Price: High → Low</option>
                </select>
              </div>
              <span className="text-[11px] text-[#7A7175] tracking-[0.16em] uppercase tabular-nums font-bold">
                {String(filteredProducts.length).padStart(2, "0")} Pieces
              </span>
            </div>
          </div>
        </Reveal>

        <div className="flex items-center gap-2 overflow-x-auto py-7">
          {["All", ...LIGHTER_CATEGORIES].map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className="px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] whitespace-nowrap border transition-all duration-300 font-bold"
                style={{
                  borderColor: active ? accent : "#DFD7DA",
                  backgroundColor: active ? accent : "#FFFFFF",
                  color: active ? "#FFFFFF" : "#3E373A",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center border border-[#E4DDDF] bg-[#FFFFFF] space-y-3">
            <p className="text-2xl font-bold text-[#111011]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              No matching pieces found
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="text-[11px] uppercase tracking-[0.2em] underline underline-offset-4 font-bold"
              style={{ color: accent }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {filteredProducts.map((product, idx) => {
              const discountPct =
                product.compareAtPrice && product.compareAtPrice > product.price
                  ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
                  : 0;

              return (
                <Reveal key={product.id} delay={(idx % 4) * 70}>
                  <article className="ember-product-card group bg-[#FFFFFF] border border-[#E8E0E3] hover:border-[#A4004F]/55 flex flex-col h-full">
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#121011]">
                      <Link href={`/lighter/products/${product.slug}`} className="block w-full h-full">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover transition duration-700 ember-ease group-hover:scale-[1.06]"
                        />
                      </Link>

                      <button
                        type="button"
                        onClick={() => setQuickViewProduct(product)}
                        className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-black/55 hover:bg-[#A4004F] text-white backdrop-blur-xs transition opacity-0 group-hover:opacity-100"
                        title="Quick View"
                        aria-label="Quick view product"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>

                      {(product.badge || discountPct > 0) && (
                        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
                          {product.badge && (
                            <span className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] bg-[#FAF9F7] text-[#111011]">
                              {product.badge}
                            </span>
                          )}
                          {discountPct > 0 && (
                            <span
                              className="px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white"
                              style={{ backgroundColor: accent }}
                            >
                              -{discountPct}%
                            </span>
                          )}
                        </div>
                      )}

                      <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ember-ease bg-gradient-to-t from-black/90 via-black/65 to-transparent">
                        <button
                          type="button"
                          disabled={product.stock <= 0}
                          onClick={() => addToBag(product, 1)}
                          className="ember-btn-sheen w-full py-3 text-[10px] font-bold uppercase tracking-[0.22em] bg-white text-[#111011] hover:bg-[#A4004F] hover:text-white transition-colors duration-300 disabled:opacity-50"
                        >
                          {product.stock > 0 ? "Quick Add to Bag" : "Out of Stock"}
                        </button>
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[10px] uppercase tracking-[0.24em] font-bold" style={{ color: accent }}>
                            {product.brand}
                          </p>
                          {product.stock > 0 && product.stock <= 10 && (
                            <span className="text-[10px] text-[#A4004F] font-semibold">
                              Only {product.stock} left
                            </span>
                          )}
                        </div>

                        <Link
                          href={`/lighter/products/${product.slug}`}
                          className="block text-[15px] font-bold leading-snug text-[#111011] hover:text-[#A4004F] transition line-clamp-2 tracking-[-0.01em]"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {product.name}
                        </Link>
                        <p className="text-[11px] text-[#7A7175]">{product.finish}</p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-[#EEE7EA]">
                        <div className="flex items-baseline gap-2">
                          <span className="text-[17px] font-bold tabular-nums tracking-tight" style={{ color: accent }}>
                            {product.price.toLocaleString()} Tk
                          </span>
                          {product.compareAtPrice && product.compareAtPrice > product.price && (
                            <span className="text-[11px] text-[#9E9498] line-through tabular-nums">
                              {product.compareAtPrice.toLocaleString()} Tk
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          disabled={product.stock <= 0}
                          onClick={() => addToBag(product, 1)}
                          className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#111011] ember-link-underline hover:text-[#A4004F] transition disabled:opacity-40"
                        >
                          + Add
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </section>

      {/* 8. Split Editorial Craft Feature */}
      <section id="craft" className="border-y border-[#E4DDDF] bg-[#FFFFFF] overflow-hidden">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 relative aspect-[4/4] lg:aspect-auto min-h-[460px] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#E4DDDF] bg-[#141210] group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={config.editorial.imageUrl || "/lighter/editorial-craft.jpg"}
              alt="Handcrafted antique brass lighter gift box set"
              className="w-full h-full object-cover transition duration-1000 ember-ease group-hover:scale-[1.04]"
            />
            <div className="absolute bottom-6 left-6 bg-[#FAF9F7]/95 backdrop-blur-md border border-[#E4DDDF] px-5 py-3.5 shadow-xl">
              <p className="text-[9px] uppercase tracking-[0.28em] font-bold" style={{ color: accent }}>
                Bench Inspected
              </p>
              <p className="text-sm font-bold text-[#111011] mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                4-Point Quality Seal
              </p>
            </div>
          </div>

          <Reveal className="lg:col-span-6 px-6 sm:px-12 lg:px-20 py-20 lg:py-28 flex flex-col justify-center gap-8">
            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-[0.3em] font-bold" style={{ color: accent }}>
                {config.editorial.eyebrow}
              </p>
              <h2
                className="text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.02] tracking-[-0.035em] text-[#111011]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {editorialLines.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </h2>
              <p className="text-[14px] sm:text-[15px] text-[#564F52] leading-[1.8] max-w-lg">
                {config.editorial.body}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#E9E2E5]">
              {config.editorial.specs.map((spec, idx) => (
                <div key={idx} className="flex items-center gap-3 text-xs text-[#1B181A] font-bold">
                  <span className="w-2 h-2 rotate-45 shrink-0" style={{ backgroundColor: accent }} />
                  <span>{spec}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/lighter/gift-sets"
                className="ember-btn-sheen px-8 py-4 bg-[#111011] hover:bg-[#A4004F] text-white text-[11px] uppercase tracking-[0.22em] font-bold inline-flex items-center gap-2.5 transition-colors duration-300"
              >
                <span>{config.editorial.ctaText}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/lighter/care-guide"
                className="px-7 py-4 border border-[#D8CFD3] hover:border-[#111011] text-[11px] uppercase tracking-[0.22em] font-bold text-[#111011] transition"
              >
                Care Journal
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. Interactive Bundle Builder */}
      <section id="bundle" className="border-b border-[#E4DDDF] bg-[#F5F1F3] py-24 sm:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFD5DA]">
              <div className="max-w-lg space-y-2.5">
                <p className="text-[11px] uppercase tracking-[0.3em] font-bold" style={{ color: accent }}>
                  Mix & Save
                </p>
                <h2
                  className="text-4xl sm:text-5xl font-bold tracking-[-0.035em] text-[#111011] leading-none"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Build a Custom Bundle
                </h2>
                <p className="text-xs sm:text-[13px] text-[#5B5256] leading-relaxed">
                  Select {config.bundleTiers.freeDeliveryMinQty} for Free Delivery,{" "}
                  {config.bundleTiers.tier3MinQty} for {config.bundleTiers.tier3Discount} Tk Off, or{" "}
                  {config.bundleTiers.tier4MinQty}+ for {config.bundleTiers.tier4Discount} Tk Off.
                </p>
                <div className="pt-2 space-y-1.5 max-w-sm">
                  <div className="w-full h-1.5 bg-[#E2D8DD] overflow-hidden">
                    <div
                      className="h-full transition-all duration-700 ember-ease"
                      style={{ width: `${bundleProgressPct}%`, backgroundColor: accent }}
                    />
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.18em] font-bold text-[#6E6468]">
                    {bundlePreview.nextPerkText ||
                      (bundlePreview.itemCount === 0
                        ? "Pick any lighters below to unlock rewards"
                        : `Max tier unlocked · ${config.bundleTiers.tier4Discount} Tk Off + Free Delivery`)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 border border-[#DFD5DA] bg-[#FFFFFF] px-6 py-4 shadow-sm">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A7175] font-semibold">Selected</p>
                  <p
                    className="text-xl font-bold tabular-nums text-[#111011]"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {bundlePreview.itemCount} {bundlePreview.itemCount === 1 ? "Piece" : "Pieces"}
                  </p>
                </div>
                <div className="h-9 w-px bg-[#E8E0E4]" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A7175] font-semibold">Bundle Total</p>
                  <p
                    className="text-xl font-bold tabular-nums"
                    style={{ color: accent, fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {bundlePreview.total.toLocaleString()} Tk
                  </p>
                </div>
                <button
                  type="button"
                  disabled={bundlePreview.itemCount === 0}
                  onClick={addBundleToBag}
                  className="ember-btn-sheen px-7 py-3.5 text-[10px] font-bold uppercase tracking-[0.22em] text-white bg-[#111011] hover:bg-[#A4004F] transition-colors duration-300 disabled:opacity-35"
                >
                  Add Bundle
                </button>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
            {products
              .filter((p) => p.isActive && p.stock > 0)
              .slice(0, 4)
              .map((p, idx) => {
                const picked = bundlePicks.includes(p.id);
                return (
                  <Reveal key={p.id} delay={idx * 80}>
                    <button
                      type="button"
                      onClick={() => toggleBundlePick(p.id)}
                      className="w-full p-3.5 border text-left transition-all duration-400 ember-ease flex flex-col gap-3.5 bg-[#FFFFFF] hover:-translate-y-1"
                      style={{
                        borderColor: picked ? accent : "#E4DBDF",
                        boxShadow: picked
                          ? `0 18px 35px -20px ${accent}80, 0 0 0 1px ${accent}`
                          : "none",
                      }}
                    >
                      <div className="relative aspect-[3/4] overflow-hidden bg-[#141211]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.imageUrl}
                          alt={p.name}
                          className="w-full h-full object-cover transition duration-700 hover:scale-105"
                        />
                        <span
                          className="absolute top-2.5 right-2.5 w-7 h-7 flex items-center justify-center border text-xs font-bold transition-all duration-300"
                          style={{
                            borderColor: picked ? accent : "rgba(255,255,255,0.65)",
                            backgroundColor: picked ? accent : "rgba(17,16,17,0.7)",
                            color: "#FFFFFF",
                          }}
                        >
                          {picked ? <Check className="w-3.5 h-3.5" /> : "+"}
                        </span>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-[#111011] line-clamp-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                          {p.name}
                        </p>
                        <p className="text-sm font-bold tabular-nums" style={{ color: accent }}>
                          {p.price.toLocaleString()} Tk
                        </p>
                      </div>
                    </button>
                  </Reveal>
                );
              })}
          </div>
        </div>
      </section>

      {/* 10. Dual House Destinations Banner (Gift Atelier & Care Journal) */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal>
            <Link
              href="/lighter/gift-sets"
              className="group relative flex flex-col justify-between min-h-[340px] p-10 bg-[#111011] text-white overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/lighter/prod-antique-giftset.jpg"
                alt="Gift Atelier"
                className="absolute inset-0 w-full h-full object-cover opacity-40 transition duration-1000 ember-ease group-hover:scale-105 group-hover:opacity-55"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25" />
              <p className="relative z-10 text-[10px] uppercase tracking-[0.3em] font-bold text-[#FF7AB5]">
                House Service 01
              </p>
              <div className="relative z-10 space-y-3">
                <h3
                  className="text-3xl sm:text-4xl font-bold tracking-[-0.03em]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Velvet Gift Atelier
                </h3>
                <p className="text-xs text-white/80 max-w-sm leading-relaxed">
                  Explore collector gift boxes and write a complimentary personalized cotton note card.
                </p>
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-bold text-white pt-1">
                  <span>Enter Gift Sets</span>
                  <ArrowUpRight className="w-4 h-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={100}>
            <Link
              href="/lighter/care-guide"
              className="group relative flex flex-col justify-between min-h-[340px] p-10 bg-[#FFFFFF] border border-[#E4DDDF] text-[#111011] overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/lighter/prod-butterfly-bronze.jpg"
                alt="Care Guide"
                className="absolute right-0 bottom-0 h-full w-1/2 object-cover opacity-20 sm:opacity-35 transition duration-1000 ember-ease group-hover:scale-105"
                style={{ maskImage: "linear-gradient(to left, black 40%, transparent 100%)", WebkitMaskImage: "linear-gradient(to left, black 40%, transparent 100%)" }}
              />
              <p className="relative z-10 text-[10px] uppercase tracking-[0.3em] font-bold" style={{ color: accent }}>
                House Journal 02
              </p>
              <div className="relative z-10 space-y-3 max-w-sm">
                <h3
                  className="text-3xl sm:text-4xl font-bold tracking-[-0.03em]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Refill & Care Guide
                </h3>
                <p className="text-xs text-[#5B5256] leading-relaxed">
                  Step-by-step bench instructions on filling kerosene cores, swapping flints, and caring for brass patina.
                </p>
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-bold pt-1" style={{ color: accent }}>
                  <span>Read the Guide</span>
                  <ArrowUpRight className="w-4 h-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 11. Trust Pillars */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-20 border-b border-[#E6DFE2]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: ShieldCheck,
              title: "Open-Box COD Check",
              desc: "Inspect finish, engraving, and hinge snap right in front of the rider before paying.",
            },
            {
              icon: Flame,
              title: "Solid Metal Build",
              desc: "Brass, bronze, and anodized steel builds — zero disposable plastic shells.",
            },
            {
              icon: Package,
              title: "Velvet Gift Ready",
              desc: "Cushioned rigid presentation packaging with careful corner protection.",
            },
            {
              icon: Truck,
              title: "64-District Dispatch",
              desc: "Fast Dhaka & nationwide delivery via Steadfast and Pathao with live tracking.",
            },
          ].map((item, idx) => (
            <Reveal key={idx} delay={idx * 70}>
              <div className="space-y-3.5 group">
                <div className="w-11 h-11 flex items-center justify-center border border-[#E4DADF] bg-white transition-colors duration-300 group-hover:border-[#A4004F]">
                  <item.icon className="w-5 h-5" style={{ color: accent }} strokeWidth={1.7} />
                </div>
                <h3
                  className="text-sm uppercase tracking-[0.16em] font-bold text-[#111011]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-xs text-[#6B6266] leading-relaxed">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 12. Press-Style Collector Reviews */}
      {reviews.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-24 sm:py-28">
          <Reveal>
            <div className="flex items-end justify-between gap-4 pb-8 border-b border-[#E6DFE2]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] font-bold" style={{ color: accent }}>
                  Verified Buyers
                </p>
                <h2
                  className="text-4xl sm:text-5xl font-bold tracking-[-0.035em] text-[#111011] mt-1 leading-none"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Collector Notes
                </h2>
              </div>
              <p className="text-[11px] text-[#7A7175] tracking-[0.18em] uppercase font-bold hidden sm:block">
                Dhaka · Chattogram · Sylhet
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pt-10">
            {reviews.slice(0, 4).map((rev, idx) => (
              <Reveal key={rev.id} delay={idx * 80}>
                <div className="relative p-7 border border-[#E6DFE2] bg-[#FFFFFF] flex flex-col justify-between gap-6 h-full hover:border-[#A4004F]/45 transition-colors duration-300">
                  <span
                    className="absolute top-4 right-5 text-5xl font-bold leading-none select-none opacity-[0.07]"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", color: accent }}
                  >
                    &ldquo;
                  </span>
                  <div className="space-y-4">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5"
                          style={{
                            color: i < rev.rating ? accent : "#E0D7DB",
                            fill: i < rev.rating ? accent : "transparent",
                          }}
                        />
                      ))}
                    </div>
                    <p className="text-[13px] text-[#352F32] leading-[1.75]">&ldquo;{rev.comment}&rdquo;</p>
                  </div>
                  <div className="pt-4 border-t border-[#EEE7EA]">
                    <p className="text-xs font-bold text-[#111011]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {rev.name}
                    </p>
                    <p className="text-[10px] text-[#7A7175] mt-0.5 font-medium">
                      {rev.city} · {rev.date}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* 13. Shared Architectural Footer */}
      <LighterSubFooter />

      {/* Product Quick View Modal */}
      <LighterQuickView
        product={quickViewProduct}
        accentColor={accent}
        onClose={() => setQuickViewProduct(null)}
        onAddToBag={addToBag}
        onOrderNow={orderNow}
      />
    </div>
  );
}

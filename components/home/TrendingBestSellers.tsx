"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Star, ShieldCheck, Check, Sparkles, ArrowRight, Eye } from "lucide-react";
import { Product } from "@/lib/types";

interface TrendingBestSellersProps {
  products: Product[];
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  onAddToCart: (product: { id: string; name: string; price: number; img?: string }) => void;
  onQuickView?: (product: Product) => void;
}

export default function TrendingBestSellers({
  products,
  wishlist,
  toggleWishlist,
  onAddToCart,
  onQuickView,
}: TrendingBestSellersProps) {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const categories = [
    { id: "all", label: "All Curations" },
    { id: "footwear", label: "Footwear" },
    { id: "traditional-fashion", label: "Artisan Silk" },
    { id: "apparel", label: "Apparel" },
    { id: "bags", label: "Canvas Bags" },
    { id: "audio", label: "Acoustics & Tech" },
  ];

  // Filter products by selected category tab
  const filteredProducts = activeTab === "all"
    ? products
    : products.filter(
        (p) =>
          p.categorySlug === activeTab ||
          p.category.toLowerCase().includes(activeTab.toLowerCase())
      );

  // Take top 8 products for clean 2-row 4-column layout
  const displayProducts = filteredProducts.slice(0, 8);

  const handleQuickAdd = (product: Product, imgUrl: string) => {
    onAddToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      img: imgUrl,
    });
    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId((prev) => (prev === product.id ? null : prev));
    }, 1800);
  };

  return (
    <section
      id="trending-best-sellers"
      className="relative w-full py-16 sm:py-24 bg-[#FAFCF9] font-sans border-b border-[#E3EAE4] overflow-hidden"
    >
      {/* Subtle Ambient Decorative Gradient Blurs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#2F6F4E]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#88B04B]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 relative z-10 space-y-10 sm:space-y-12">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#E0E8E1]">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2F2A] tracking-tight font-serif sm:font-sans">
              Trending Best Sellers
            </h2>

            <p className="text-xs sm:text-sm text-[#556961] font-normal leading-relaxed">
              Explore the most coveted pieces crafted by certified Bangladeshi artisans and social merchants. Every piece is hand-inspected and backed by open-box Cash on Delivery.
            </p>
          </div>

          {/* Sleek Category Filter Navigation */}
          <div className="flex items-center gap-1.5 p-1 bg-white border border-[#E0E8E1] rounded-xs shadow-2xs overflow-x-auto scrollbar-none self-start lg:self-end max-w-full">
            {categories.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`px-3.5 sm:px-4 py-2 rounded-xs text-xs font-semibold tracking-wider transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? "bg-[#0F2F2A] text-white shadow-xs"
                      : "text-[#556961] hover:text-[#0F2F2A] hover:bg-black/5"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* High-Fashion Editorial Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-7">
          {displayProducts.map((product) => {
            const isWishlisted = wishlist.includes(product.id);
            const isAdded = justAddedId === product.id;
            const primaryImg =
              product.media.find((m) => m.isPrimary)?.url ||
              product.media[0]?.url ||
              "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80";

            const discountPercent = product.compareAtPrice
              ? Math.round(
                  ((product.compareAtPrice - product.price) /
                    product.compareAtPrice) *
                    100
                )
              : null;

            return (
              <div
                key={product.id}
                className="group flex flex-col justify-between bg-white border border-[#E3EAE4] hover:border-[#2F6F4E]/40 rounded-xs transition-all duration-300 shadow-2xs hover:shadow-md overflow-hidden"
              >
                {/* 1. Full-Bleed High-Fashion Portrait Image (Aspect 4/5) */}
                <div className="relative aspect-[4/5] bg-[#F2F5F2] overflow-hidden select-none">
                  <Link
                    href={`/products/${product.slug}`}
                    className="block w-full h-full"
                  >
                    <img
                      src={primaryImg}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                  </Link>

                  {/* Gradient Overlay on Hover for Contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  {/* Top Badges: Discount & COD Assurance */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
                    {discountPercent && discountPercent > 0 && (
                      <span className="bg-[#0F2F2A] text-white text-[10px] font-bold px-2.5 py-1 rounded-xs tracking-wider uppercase shadow-xs">
                        {discountPercent}% OFF
                      </span>
                    )}
                    <span className="bg-white/95 backdrop-blur-md text-[#0F2F2A] text-[10px] font-semibold px-2 py-0.5 rounded-xs shadow-2xs border border-[#E0E8E1] flex items-center gap-1 w-fit">
                      <ShieldCheck className="w-3 h-3 text-[#2F6F4E]" />
                      <span>COD Verified</span>
                    </span>
                  </div>

                  {/* Top-Right: Quick View & Glass Wishlist Buttons */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
                    {onQuickView && (
                      <button
                        onClick={() => onQuickView(product)}
                        className="w-8 h-8 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-white/40 flex items-center justify-center text-[#0F2F2A] hover:text-[#2F6F4E] shadow-xs hover:scale-110 active:scale-95 transition-all duration-200"
                        title="Quick View"
                        aria-label="Quick View"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    )}

                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="w-8 h-8 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-white/40 flex items-center justify-center text-[#0F2F2A] hover:text-rose-500 shadow-xs hover:scale-110 active:scale-95 transition-all duration-200"
                      aria-label="Save to Wishlist"
                    >
                      <Heart
                        className={`w-4 h-4 transition-colors ${
                          isWishlisted
                            ? "fill-rose-500 text-rose-500"
                            : "text-gray-700"
                        }`}
                      />
                    </button>
                  </div>

                  {/* Quick Action Slide-up Bar on Desktop & Mobile */}
                  <div className="absolute bottom-3 inset-x-3 z-10 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 sm:block">
                    <button
                      onClick={() => handleQuickAdd(product, primaryImg)}
                      className={`w-full py-2.5 px-4 rounded-xs text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 ${
                        isAdded
                          ? "bg-emerald-600 text-white"
                          : "bg-white/95 hover:bg-white text-[#0F2F2A] hover:text-[#2F6F4E] backdrop-blur-md"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4 stroke-[2.5]" />
                          <span>Added to Bag</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Quick Add to Bag</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* 2. Editorial Product Metadata */}
                <div className="p-4 sm:p-4.5 flex flex-col flex-1 justify-between space-y-3 bg-white">
                  <div className="space-y-1.5">
                    {/* Merchant & Rating Row */}
                    <div className="flex items-center justify-between text-[11px]">
                      <Link
                        href={`/stores/${product.storeSlug}`}
                        className="text-[#2F6F4E] font-bold uppercase tracking-wider text-[10px] hover:underline truncate max-w-[150px]"
                      >
                        {product.sellerName}
                      </Link>

                      <div className="flex items-center gap-1 text-amber-500 font-bold shrink-0">
                        <Star className="w-3 h-3 fill-amber-400" />
                        <span className="text-[11px] text-[#0F2F2A]">
                          {product.rating.toFixed(1)}
                        </span>
                        <span className="text-gray-400 font-normal text-[10px]">
                          ({product.reviewCount})
                        </span>
                      </div>
                    </div>

                    {/* Product Title */}
                    <Link href={`/products/${product.slug}`} className="block">
                      <h3 className="font-semibold text-xs sm:text-sm text-[#0F2F2A] group-hover:text-[#2F6F4E] transition-colors duration-200 line-clamp-2 leading-snug">
                        {product.name}
                      </h3>
                    </Link>
                  </div>

                  {/* 3. Pricing & Doorstep Inspection Assurance */}
                  <div className="pt-2.5 border-t border-[#EEF2EF] flex items-end justify-between gap-2">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm sm:text-base font-extrabold text-[#0F2F2A] font-serif sm:font-sans">
                          ৳ {product.price.toLocaleString("en-BD")}
                        </span>
                        {product.compareAtPrice &&
                          product.compareAtPrice > product.price && (
                            <span className="text-xs text-gray-400 line-through">
                              ৳ {product.compareAtPrice.toLocaleString("en-BD")}
                            </span>
                          )}
                      </div>
                      <span className="text-[10px] text-[#2F6F4E] font-medium flex items-center gap-1 mt-0.5">
                        <Check className="w-2.5 h-2.5" />
                        <span>Doorstep Inspection</span>
                      </span>
                    </div>

                    {/* Mobile Quick Add Button (Always visible on mobile) */}
                    <div className="sm:hidden">
                      <button
                        onClick={() => handleQuickAdd(product, primaryImg)}
                        className={`p-2 rounded-xs transition shadow-xs ${
                          isAdded
                            ? "bg-emerald-600 text-white"
                            : "bg-[#0F2F2A] text-white"
                        }`}
                        aria-label="Add to bag"
                      >
                        {isAdded ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <ShoppingBag className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Editorial Callout Strip */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 sm:p-6 bg-white border border-[#E0E8E1] rounded-xs shadow-2xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#2F6F4E]/10 flex items-center justify-center text-[#2F6F4E] shrink-0 font-bold text-sm">
              48+
            </div>
            <div>
              <p className="font-bold text-xs sm:text-sm text-[#0F2F2A]">
                Discover More Certified Artisan Drops
              </p>
              <p className="text-[11px] text-[#556961]">
                Every item is authenticated and shipped with 100% money-back quality guarantee.
              </p>
            </div>
          </div>

          <a
            href="#new-collection"
            className="inline-flex items-center gap-2 bg-[#0F2F2A] hover:bg-[#2F6F4E] text-white text-xs font-bold px-6 py-2.5 rounded-xs transition-colors duration-200 tracking-wider uppercase shrink-0 shadow-xs"
          >
            <span>Explore All Collections</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

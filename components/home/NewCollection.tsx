"use client";

import Link from "next/link";
import { Heart, Star, ShieldCheck } from "lucide-react";
import { Product } from "@/lib/types";

interface NewCollectionProps {
  products: Product[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  onAddToCart: (product: { id: string; name: string; price: number; img?: string }) => void;
}

export default function NewCollection({
  products,
  selectedCategory,
  setSelectedCategory,
  wishlist,
  toggleWishlist,
  onAddToCart,
}: NewCollectionProps) {
  // Category filter mapping for New Collection
  const categoryFilters = [
    { id: "all", label: "ALL" },
    { id: "apparel", label: "APPAREL" },
    { id: "footwear", label: "SHOES" },
    { id: "bags", label: "BAGS" },
    { id: "audio", label: "AUDIO" },
    { id: "traditional-fashion", label: "SILKS" },
  ];

  // Specific items for Row 1 of New Collection (Staggered Bento)
  const row1CasualShoe = products.find(p => p.id === "prd_07") || products[0];
  const row1KnitPolo = products.find(p => p.id === "prd_08") || products[1];
  const row1CyanTote = products.find(p => p.id === "prd_09") || products[2];

  // Specific items for Row 2 of New Collection (4 balanced cards)
  const row2Tee = products.find(p => p.id === "prd_10") || products[3];
  const row2Top = products.find(p => p.id === "prd_11") || products[4];
  const row2Headphone = products.find(p => p.id === "prd_12") || products[1];
  const row2Backpack = products.find(p => p.id === "prd_13") || products[0];

  return (
    <section id="new-collection" className="relative w-full overflow-hidden bg-black py-16 sm:py-24 my-6 sm:my-10 font-sans">
      {/* Full-Width Ambient Runway Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none filter brightness-90 contrast-[1.05]"
      >
        <source src="/Video-Assets/new-collection.mp4" type="video/mp4" />
      </video>

      {/* Minimal Subtle Dark Overlay for Crystal-Clear Video Visibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/65 pointer-events-none" />

      {/* Centered Content Container */}
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 relative z-10 space-y-8 sm:space-y-10">
        {/* Header & Simple Sleek Tabs (No extra text, no sound/pause buttons) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-white/20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-serif sm:font-sans">
            New Collection
          </h2>

          {/* Simple & Sleek Glass Tabs */}
          <div className="flex items-center gap-1 sm:gap-1.5 p-1 bg-black/40 backdrop-blur-xl rounded-lg border border-white/15 overflow-x-auto scrollbar-none">
            {categoryFilters.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold tracking-wider transition-all duration-200 whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? "bg-white text-black shadow-md font-bold"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Row 1: Staggered Bento Cards (Low Opacity Glass, Clean Radius & Emerald Accents) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 items-stretch">
          {/* Card 1: Casual Shoe (3 cols) */}
          <div className="lg:col-span-3 bg-white/10 hover:bg-white/15 backdrop-blur-xl border border-white/15 hover:border-white/30 rounded-lg p-4 sm:p-5 flex flex-col justify-between shadow-xl hover:-translate-y-0.5 transition-all duration-300 group">
            <div className="bg-white/5 backdrop-blur-md rounded-md p-4 relative overflow-hidden h-[300px] flex items-center justify-center border border-white/10">
              <button
                onClick={() => toggleWishlist(row1CasualShoe.id)}
                className="absolute top-3 right-3 w-8 h-8 rounded-md bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-xs transition hover:scale-105 z-10"
                aria-label="Wishlist"
              >
                <Heart className={`w-4 h-4 ${wishlist.includes(row1CasualShoe.id) ? "fill-rose-500 text-rose-500" : "text-white hover:text-rose-400"}`} />
              </button>
              
              <Link href={`/products/${row1CasualShoe.slug}`} className="w-full h-full flex items-center justify-center">
                <img
                  src={row1CasualShoe.media[0]?.url}
                  alt={row1CasualShoe.name}
                  className="max-h-52 object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-md"
                />
              </Link>
            </div>

            <div className="mt-3.5 flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-xs text-white group-hover:text-emerald-300 transition">
                  <Link href={`/products/${row1CasualShoe.slug}`}>
                    Casual Shoe
                  </Link>
                </h3>
                <div className="flex items-baseline gap-1.5 mt-0.5">
                  <p className="text-xs font-bold text-emerald-400">৳ {row1CasualShoe.price.toLocaleString()}</p>
                  {row1CasualShoe.compareAtPrice && (
                    <span className="text-[10px] text-white/40 line-through">৳ {row1CasualShoe.compareAtPrice.toLocaleString()}</span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-[10px] text-amber-300 font-semibold mt-1">
                  <Star className="w-2.5 h-2.5 fill-amber-300" />
                  <span>{row1CasualShoe.rating}</span>
                  <span className="text-white/40">• COD Ready</span>
                </div>
              </div>

              <button
                onClick={() => onAddToCart({ id: row1CasualShoe.id, name: row1CasualShoe.name, price: row1CasualShoe.price, img: row1CasualShoe.media[0]?.url })}
                className="text-[11px] font-bold text-[#0F2F2A] bg-white hover:bg-emerald-400 hover:text-black px-3.5 py-1.5 rounded-md transition shadow-sm uppercase tracking-wider shrink-0"
              >
                + Bag
              </button>
            </div>
          </div>

          {/* Card 2: Center Featured - Gray-Shirt Knit Polo (6 cols) */}
          <div className="lg:col-span-6 bg-white/10 hover:bg-white/15 backdrop-blur-xl border border-white/15 hover:border-white/30 rounded-lg p-4 sm:p-5 flex flex-col justify-between shadow-xl hover:-translate-y-0.5 transition-all duration-300 group">
            <div className="rounded-md relative overflow-hidden h-[300px] flex items-center justify-center border border-white/10 bg-black/20">
              <span className="absolute top-3 left-3 bg-white text-[#0F2F2A] font-extrabold text-[9px] uppercase tracking-wider px-2.5 py-0.5 rounded shadow-xs z-10">
                FEATURED LOOK
              </span>

              <button
                onClick={() => toggleWishlist(row1KnitPolo.id)}
                className="absolute top-3 right-3 w-8 h-8 rounded-md bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-xs transition hover:scale-105 z-10"
                aria-label="Wishlist"
              >
                <Heart className={`w-4 h-4 ${wishlist.includes(row1KnitPolo.id) ? "fill-rose-500 text-rose-500" : "text-white hover:text-rose-400"}`} />
              </button>

              <Link href={`/products/${row1KnitPolo.slug}`} className="w-full h-full flex items-center justify-center">
                <img
                  src={row1KnitPolo.media[0]?.url}
                  alt={row1KnitPolo.name}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                />
              </Link>
            </div>

            <div className="mt-3.5 flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-xs text-white group-hover:text-emerald-300 transition">
                  <Link href={`/products/${row1KnitPolo.slug}`}>
                    Gray-Shirt
                  </Link>
                </h3>
                <div className="flex items-baseline gap-1.5 mt-0.5">
                  <p className="text-xs font-bold text-emerald-400">৳ {row1KnitPolo.price.toLocaleString()}</p>
                  {row1KnitPolo.compareAtPrice && (
                    <span className="text-[10px] text-white/40 line-through">৳ {row1KnitPolo.compareAtPrice.toLocaleString()}</span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-[10px] text-amber-300 font-semibold mt-1">
                  <Star className="w-2.5 h-2.5 fill-amber-300" />
                  <span>{row1KnitPolo.rating}</span>
                  <span className="text-white/40">• Verified Artisan Look</span>
                </div>
              </div>

              <button
                onClick={() => onAddToCart({ id: row1KnitPolo.id, name: row1KnitPolo.name, price: row1KnitPolo.price, img: row1KnitPolo.media[0]?.url })}
                className="text-[11px] font-bold text-[#0F2F2A] bg-white hover:bg-emerald-400 hover:text-black px-3.5 py-1.5 rounded-md transition shadow-sm uppercase tracking-wider shrink-0"
              >
                + Bag
              </button>
            </div>
          </div>

          {/* Card 3: Woman Tote Bag (3 cols) */}
          <div className="lg:col-span-3 bg-white/10 hover:bg-white/15 backdrop-blur-xl border border-white/15 hover:border-white/30 rounded-lg p-4 sm:p-5 flex flex-col justify-between shadow-xl hover:-translate-y-0.5 transition-all duration-300 group">
            <div className="bg-white/5 backdrop-blur-md rounded-md p-4 relative overflow-hidden h-[300px] flex items-center justify-center border border-white/10">
              <button
                onClick={() => toggleWishlist(row1CyanTote.id)}
                className="absolute top-3 right-3 w-8 h-8 rounded-md bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-xs transition hover:scale-105 z-10"
                aria-label="Wishlist"
              >
                <Heart className={`w-4 h-4 ${wishlist.includes(row1CyanTote.id) ? "fill-rose-500 text-rose-500" : "text-white hover:text-rose-400"}`} />
              </button>

              <Link href={`/products/${row1CyanTote.slug}`} className="w-full h-full flex items-center justify-center">
                <img
                  src={row1CyanTote.media[0]?.url}
                  alt={row1CyanTote.name}
                  className="max-h-56 object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-md"
                />
              </Link>
            </div>

            <div className="mt-3.5 flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-xs text-white group-hover:text-emerald-300 transition">
                  <Link href={`/products/${row1CyanTote.slug}`}>
                    Woman Tote Bag
                  </Link>
                </h3>
                <div className="flex items-baseline gap-1.5 mt-0.5">
                  <p className="text-xs font-bold text-emerald-400">৳ {row1CyanTote.price.toLocaleString()}</p>
                  {row1CyanTote.compareAtPrice && (
                    <span className="text-[10px] text-white/40 line-through">৳ {row1CyanTote.compareAtPrice.toLocaleString()}</span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-[10px] text-amber-300 font-semibold mt-1">
                  <Star className="w-2.5 h-2.5 fill-amber-300" />
                  <span>{row1CyanTote.rating}</span>
                  <span className="text-white/40">• Canvas Handloom</span>
                </div>
              </div>

              <button
                onClick={() => onAddToCart({ id: row1CyanTote.id, name: row1CyanTote.name, price: row1CyanTote.price, img: row1CyanTote.media[0]?.url })}
                className="text-[11px] font-bold text-[#0F2F2A] bg-white hover:bg-emerald-400 hover:text-black px-3.5 py-1.5 rounded-md transition shadow-sm uppercase tracking-wider shrink-0"
              >
                + Bag
              </button>
            </div>
          </div>
        </div>

        {/* Row 2: 4 Balanced Cards (Low Opacity Glass, Clean Radius & Emerald Accents) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 4: Fashion T-Shirt */}
          <div className="bg-white/10 hover:bg-white/15 backdrop-blur-xl border border-white/15 hover:border-white/30 rounded-lg p-4 flex flex-col justify-between shadow-xl hover:-translate-y-0.5 transition-all duration-300 group">
            <div className="rounded-md relative overflow-hidden h-[260px] flex items-center justify-center border border-white/10 bg-black/20">
              <button
                onClick={() => toggleWishlist(row2Tee.id)}
                className="absolute top-3 right-3 w-8 h-8 rounded-md bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-xs transition hover:scale-105 z-10"
                aria-label="Wishlist"
              >
                <Heart className={`w-4 h-4 ${wishlist.includes(row2Tee.id) ? "fill-rose-500 text-rose-500" : "text-white hover:text-rose-400"}`} />
              </button>

              <Link href={`/products/${row2Tee.slug}`} className="w-full h-full flex items-center justify-center">
                <img
                  src={row2Tee.media[0]?.url}
                  alt={row2Tee.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
              </Link>
            </div>

            <div className="mt-3 flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-xs text-white group-hover:text-emerald-300 transition">
                  <Link href={`/products/${row2Tee.slug}`}>
                    Fashion T-Shirt
                  </Link>
                </h3>
                <p className="text-xs font-bold text-emerald-400 mt-0.5">৳ {row2Tee.price.toLocaleString()}</p>
              </div>

              <button
                onClick={() => onAddToCart({ id: row2Tee.id, name: row2Tee.name, price: row2Tee.price, img: row2Tee.media[0]?.url })}
                className="text-[11px] font-bold text-[#0F2F2A] bg-white hover:bg-emerald-400 hover:text-black px-3.5 py-1.5 rounded-md transition shadow-sm uppercase tracking-wider"
              >
                + Bag
              </button>
            </div>
          </div>

          {/* Card 5: Kids Top / Camisole */}
          <div className="bg-white/10 hover:bg-white/15 backdrop-blur-xl border border-white/15 hover:border-white/30 rounded-lg p-4 flex flex-col justify-between shadow-xl hover:-translate-y-0.5 transition-all duration-300 group">
            <div className="bg-white/5 backdrop-blur-md rounded-md p-4 relative overflow-hidden h-[260px] flex items-center justify-center border border-white/10">
              <button
                onClick={() => toggleWishlist(row2Top.id)}
                className="absolute top-3 right-3 w-8 h-8 rounded-md bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-xs transition hover:scale-105 z-10"
                aria-label="Wishlist"
              >
                <Heart className={`w-4 h-4 ${wishlist.includes(row2Top.id) ? "fill-rose-500 text-rose-500" : "text-white hover:text-rose-400"}`} />
              </button>

              <Link href={`/products/${row2Top.slug}`} className="w-full h-full flex items-center justify-center">
                <img
                  src={row2Top.media[0]?.url}
                  alt={row2Top.name}
                  className="max-h-48 object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-md"
                />
              </Link>
            </div>

            <div className="mt-3 flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-xs text-white group-hover:text-emerald-300 transition">
                  <Link href={`/products/${row2Top.slug}`}>
                    Kids Top
                  </Link>
                </h3>
                <p className="text-xs font-bold text-emerald-400 mt-0.5">৳ {row2Top.price.toLocaleString()}</p>
              </div>

              <button
                onClick={() => onAddToCart({ id: row2Top.id, name: row2Top.name, price: row2Top.price, img: row2Top.media[0]?.url })}
                className="text-[11px] font-bold text-[#0F2F2A] bg-white hover:bg-emerald-400 hover:text-black px-3.5 py-1.5 rounded-md transition shadow-sm uppercase tracking-wider"
              >
                + Bag
              </button>
            </div>
          </div>

          {/* Card 6: Smart Headphone */}
          <div className="bg-white/10 hover:bg-white/15 backdrop-blur-xl border border-white/15 hover:border-white/30 rounded-lg p-4 flex flex-col justify-between shadow-xl hover:-translate-y-0.5 transition-all duration-300 group">
            <div className="bg-white/5 backdrop-blur-md rounded-md p-4 relative overflow-hidden h-[260px] flex items-center justify-center border border-white/10">
              <button
                onClick={() => toggleWishlist(row2Headphone.id)}
                className="absolute top-3 right-3 w-8 h-8 rounded-md bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-xs transition hover:scale-105 z-10"
                aria-label="Wishlist"
              >
                <Heart className={`w-4 h-4 ${wishlist.includes(row2Headphone.id) ? "fill-rose-500 text-rose-500" : "text-white hover:text-rose-400"}`} />
              </button>

              <Link href={`/products/${row2Headphone.slug}`} className="w-full h-full flex items-center justify-center">
                <img
                  src={row2Headphone.media[0]?.url}
                  alt={row2Headphone.name}
                  className="max-h-48 object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-md"
                />
              </Link>
            </div>

            <div className="mt-3 flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-xs text-white group-hover:text-emerald-300 transition">
                  <Link href={`/products/${row2Headphone.slug}`}>
                    Smart Headphone
                  </Link>
                </h3>
                <p className="text-xs font-bold text-emerald-400 mt-0.5">৳ {row2Headphone.price.toLocaleString()}</p>
              </div>

              <button
                onClick={() => onAddToCart({ id: row2Headphone.id, name: row2Headphone.name, price: row2Headphone.price, img: row2Headphone.media[0]?.url })}
                className="text-[11px] font-bold text-[#0F2F2A] bg-white hover:bg-emerald-400 hover:text-black px-3.5 py-1.5 rounded-md transition shadow-sm uppercase tracking-wider"
              >
                + Bag
              </button>
            </div>
          </div>

          {/* Card 7: Nike Urban Backpack */}
          <div className="bg-white/10 hover:bg-white/15 backdrop-blur-xl border border-white/15 hover:border-white/30 rounded-lg p-4 flex flex-col justify-between shadow-xl hover:-translate-y-0.5 transition-all duration-300 group">
            <div className="bg-white/5 backdrop-blur-md rounded-md p-4 relative overflow-hidden h-[260px] flex items-center justify-center border border-white/10">
              <button
                onClick={() => toggleWishlist(row2Backpack.id)}
                className="absolute top-3 right-3 w-8 h-8 rounded-md bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-xs transition hover:scale-105 z-10"
                aria-label="Wishlist"
              >
                <Heart className={`w-4 h-4 ${wishlist.includes(row2Backpack.id) ? "fill-rose-500 text-rose-500" : "text-white hover:text-rose-400"}`} />
              </button>

              <Link href={`/products/${row2Backpack.slug}`} className="w-full h-full flex items-center justify-center">
                <img
                  src={row2Backpack.media[0]?.url}
                  alt={row2Backpack.name}
                  className="max-h-48 object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-md"
                />
              </Link>
            </div>

            <div className="mt-3 flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-xs text-white group-hover:text-emerald-300 transition">
                  <Link href={`/products/${row2Backpack.slug}`}>
                    Nike Urban Backpack
                  </Link>
                </h3>
                <p className="text-xs font-bold text-emerald-400 mt-0.5">৳ {row2Backpack.price.toLocaleString()}</p>
              </div>

              <button
                onClick={() => onAddToCart({ id: row2Backpack.id, name: row2Backpack.name, price: row2Backpack.price, img: row2Backpack.media[0]?.url })}
                className="text-[11px] font-bold text-[#0F2F2A] bg-white hover:bg-emerald-400 hover:text-black px-3.5 py-1.5 rounded-md transition shadow-sm uppercase tracking-wider"
              >
                + Bag
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

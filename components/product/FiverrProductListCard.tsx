"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Star, ShieldCheck, ShoppingBag, Eye, Check, Truck, MapPin } from "lucide-react";
import { Product } from "@/lib/types";

interface FiverrProductListCardProps {
  product: Product;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  onAddToCart: (product: { id: string; name: string; price: number; img?: string }) => void;
  onQuickView?: (product: Product) => void;
}

export default function FiverrProductListCard({
  product,
  wishlist,
  toggleWishlist,
  onAddToCart,
  onQuickView,
}: FiverrProductListCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const isWishlisted = wishlist.includes(product.id);
  const primaryImg =
    product.media.find((m) => m.isPrimary)?.url ||
    product.media[0]?.url ||
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80";

  const discountPercent = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : null;

  const handleAdd = () => {
    onAddToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      img: primaryImg,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="group flex flex-col sm:flex-row bg-white border border-[#E3EAE4] hover:border-[#2F6F4E]/40 rounded-xs shadow-2xs hover:shadow-md transition-all duration-200 overflow-hidden font-sans">
      {/* 1. Left: Product Media (Image Preview with Badges) */}
      <div className="w-full sm:w-56 md:w-64 lg:w-72 shrink-0 relative aspect-[4/3] sm:aspect-auto sm:h-auto min-h-[220px] bg-[#F2F5F2] overflow-hidden select-none">
        <Link href={`/products/${product.slug}`} className="block w-full h-full">
          <img
            src={primaryImg}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
          />
        </Link>

        {/* Discount Badge */}
        {discountPercent && discountPercent > 0 && (
          <span className="absolute top-3 left-3 bg-[#0F2F2A] text-white text-[10px] font-bold px-2 py-0.5 rounded-xs tracking-wider uppercase shadow-xs">
            {discountPercent}% OFF
          </span>
        )}

        {/* Wishlist Button */}
        <button
          onClick={() => toggleWishlist(product.id)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-white/40 flex items-center justify-center text-[#0F2F2A] hover:text-rose-500 shadow-xs hover:scale-110 active:scale-95 transition z-10"
          aria-label="Save to Wishlist"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? "fill-rose-500 text-rose-500" : "text-gray-700"
            }`}
          />
        </button>

        {/* COD Badge Bottom Left of Image */}
        <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-md text-[#0F2F2A] text-[10px] font-semibold px-2 py-0.5 rounded-xs border border-[#E0E8E1] flex items-center gap-1 shadow-2xs">
          <ShieldCheck className="w-3 h-3 text-[#2F6F4E]" />
          <span>COD Verified</span>
        </div>
      </div>

      {/* 2. Middle: Fiverr-style Service / Product Information */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Seller Profile Row */}
          <div className="flex items-center justify-between text-xs">
            <Link
              href={`/stores/${product.storeSlug}`}
              className="flex items-center gap-2 group/seller"
            >
              <div className="w-6 h-6 rounded-full bg-[#2F6F4E]/10 text-[#2F6F4E] flex items-center justify-center font-bold text-[10px] uppercase shrink-0">
                {product.sellerName.slice(0, 2)}
              </div>
              <span className="font-bold text-xs text-[#0F2F2A] group-hover/seller:text-[#2F6F4E] transition flex items-center gap-1">
                <span>{product.sellerName}</span>
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              </span>
              <span className="text-[10px] text-gray-400 hidden md:inline">• Level 2 Artisan</span>
            </Link>

            {/* Rating */}
            <div className="flex items-center gap-1 text-amber-500 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span className="text-[#0F2F2A] text-xs">{product.rating.toFixed(1)}</span>
              <span className="text-gray-400 font-normal text-[11px]">({product.reviewCount})</span>
            </div>
          </div>

          {/* Product Title (Fiverr Gig style) */}
          <Link href={`/products/${product.slug}`} className="block">
            <h3 className="font-bold text-sm sm:text-base text-[#0F2F2A] group-hover:text-[#2F6F4E] transition leading-snug">
              {product.name}
            </h3>
          </Link>

          {/* Short Description */}
          <p className="text-xs text-[#556961] leading-relaxed line-clamp-2">
            {product.description}
          </p>

          {/* Bullet Feature Highlights (Fiverr Service Bullets) */}
          {product.features && product.features.length > 0 && (
            <div className="pt-1 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#556961]">
              {product.features.slice(0, 3).map((feat, idx) => (
                <div key={idx} className="flex items-center gap-1">
                  <Check className="w-3 h-3 text-[#2F6F4E] shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Trust Badges Bar */}
        <div className="pt-2 border-t border-[#F0F4F0] flex flex-wrap items-center gap-3 text-[11px] text-[#556961]">
          <span className="flex items-center gap-1 text-[#2F6F4E] font-medium">
            <Truck className="w-3.5 h-3.5" />
            <span>48-72h Doorstep Delivery</span>
          </span>
          <span className="text-gray-300">•</span>
          <span>Open-Box Inspection Guaranteed</span>
          <span className="text-gray-300">•</span>
          <span>7-Day Return</span>
        </div>
      </div>

      {/* 3. Right: Fiverr-style Pricing & Action Box */}
      <div className="sm:w-56 md:w-60 shrink-0 p-5 sm:p-6 bg-[#FAFCF9] border-t sm:border-t-0 sm:border-l border-[#EEF2EF] flex flex-col justify-between space-y-4">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block">
            Starting Price
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl sm:text-2xl font-black text-[#0F2F2A] font-serif sm:font-sans">
              ৳ {product.price.toLocaleString("en-BD")}
            </span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-xs text-gray-400 line-through">
                ৳ {product.compareAtPrice.toLocaleString("en-BD")}
              </span>
            )}
          </div>
          <span className="text-[10px] font-bold text-emerald-600 block">
            Cash on Delivery Available
          </span>
        </div>

        {/* Buttons */}
        <div className="space-y-2">
          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              className="w-full py-2 px-3 rounded-xs text-xs font-semibold text-[#0F2F2A] hover:bg-white border border-[#E0E8E1] flex items-center justify-center gap-1.5 transition"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Quick Preview</span>
            </button>
          )}

          <button
            onClick={handleAdd}
            className={`w-full py-2.5 px-3 rounded-xs text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition shadow-xs active:scale-95 ${
              justAdded
                ? "bg-emerald-600 text-white"
                : "bg-[#0F2F2A] hover:bg-[#2F6F4E] text-white"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

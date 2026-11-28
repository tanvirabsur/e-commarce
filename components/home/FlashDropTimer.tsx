"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Clock, Flame, ShieldCheck, ShoppingBag, ArrowRight, Eye, Check } from "lucide-react";
import { Product } from "@/lib/types";

interface FlashDropTimerProps {
  products: Product[];
  onAddToCart: (product: { id: string; name: string; price: number; img?: string }) => void;
  onQuickView?: (product: Product) => void;
}

export default function FlashDropTimer({ products, onAddToCart, onQuickView }: FlashDropTimerProps) {
  // Live ticking countdown timer
  const [timeLeft, setTimeLeft] = useState({
    hours: 8,
    minutes: 42,
    seconds: 15,
  });

  const [claimedCount, setClaimedCount] = useState<Record<string, number>>({
    prd_07: 19,
    prd_03: 11,
    prd_09: 14,
  });

  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Pick 3 specific deal products
  const dealProducts = [
    products.find((p) => p.id === "prd_07") || products[0],
    products.find((p) => p.id === "prd_03") || products[1],
    products.find((p) => p.id === "prd_09") || products[2],
  ].filter(Boolean) as Product[];

  const handleClaim = (product: Product) => {
    const primaryImg = product.media.find((m) => m.isPrimary)?.url || product.media[0]?.url;
    onAddToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      img: primaryImg,
    });
    setAddedId(product.id);
    setClaimedCount((prev) => ({
      ...prev,
      [product.id]: (prev[product.id] || 15) + 1,
    }));
    setTimeout(() => setAddedId(null), 1800);
  };

  return (
    <section className="w-full bg-[#0F2F2A] text-white py-16 sm:py-20 font-sans relative overflow-hidden">
      {/* Background radial atmosphere */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#88B04B]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 relative z-10 space-y-10 sm:space-y-12">
        {/* Deal Header with Live Clock */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-white/15">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Flame className="w-4 h-4 fill-emerald-400" />
              <span>Limited Stock Exclusive Curation</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-serif sm:font-sans">
              Midnight Flash Drops
            </h2>

            <p className="text-xs sm:text-sm text-white/75 leading-relaxed font-normal">
              Special promotional prices backed by verified artisan workshops. Every order includes open-box inspection and doorstep Cash on Delivery.
            </p>
          </div>

          {/* Live Urgency Countdown Timer */}
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 p-3 sm:p-4 rounded-xs self-start lg:self-end">
            <Clock className="w-5 h-5 text-emerald-400 shrink-0" />
            <div className="flex items-center gap-2 text-center">
              <div>
                <span className="text-xl sm:text-2xl font-black font-mono text-white block">
                  {String(timeLeft.hours).padStart(2, "0")}
                </span>
                <span className="text-[9px] uppercase tracking-wider text-white/60 font-bold">Hours</span>
              </div>
              <span className="text-xl font-mono text-emerald-400 font-bold mb-3">:</span>
              <div>
                <span className="text-xl sm:text-2xl font-black font-mono text-white block">
                  {String(timeLeft.minutes).padStart(2, "0")}
                </span>
                <span className="text-[9px] uppercase tracking-wider text-white/60 font-bold">Mins</span>
              </div>
              <span className="text-xl font-mono text-emerald-400 font-bold mb-3">:</span>
              <div>
                <span className="text-xl sm:text-2xl font-black font-mono text-emerald-400 block">
                  {String(timeLeft.seconds).padStart(2, "0")}
                </span>
                <span className="text-[9px] uppercase tracking-wider text-white/60 font-bold">Secs</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Flash Drop Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {dealProducts.map((product) => {
            const primaryImg = product.media.find((m) => m.isPrimary)?.url || product.media[0]?.url;
            const isAdded = addedId === product.id;
            const claimed = claimedCount[product.id] || 18;
            const maxStock = product.stock + claimed;
            const percentClaimed = Math.min(95, Math.round((claimed / maxStock) * 100));

            return (
              <div
                key={product.id}
                className="bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/15 hover:border-emerald-400/40 rounded-xs overflow-hidden transition-all duration-300 flex flex-col justify-between group shadow-xl"
              >
                <div>
                  {/* Portrait Media */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-black/40">
                    <img
                      src={primaryImg}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none" />

                    {/* Savings Pill */}
                    <div className="absolute top-3 left-3 bg-emerald-400 text-black text-[10px] font-extrabold px-2.5 py-1 rounded-xs uppercase tracking-wider shadow-md">
                      SAVE ৳ {product.compareAtPrice ? (product.compareAtPrice - product.price).toLocaleString("en-BD") : "500"}
                    </div>

                    {/* Quick View Button on Image */}
                    {onQuickView && (
                      <button
                        onClick={() => onQuickView(product)}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur-md border border-white/25 flex items-center justify-center text-white transition hover:scale-105 shadow-md"
                        title="Quick View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    )}

                    {/* Merchant Credit Overlay */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white/90">
                      <span className="text-[11px] font-bold tracking-wider text-emerald-300 uppercase">
                        {product.sellerName}
                      </span>
                      <span className="flex items-center gap-1 text-[11px]">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>COD Guaranteed</span>
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 sm:p-6 space-y-4">
                    <Link href={`/products/${product.slug}`} className="block">
                      <h3 className="font-bold text-sm sm:text-base text-white group-hover:text-emerald-300 transition line-clamp-1">
                        {product.name}
                      </h3>
                    </Link>

                    {/* Pricing */}
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xl sm:text-2xl font-black text-white font-serif sm:font-sans">
                        ৳ {product.price.toLocaleString("en-BD")}
                      </span>
                      {product.compareAtPrice && product.compareAtPrice > product.price && (
                        <span className="text-xs text-white/50 line-through">
                          ৳ {product.compareAtPrice.toLocaleString("en-BD")}
                        </span>
                      )}
                    </div>

                    {/* Stock Scarcity Progress Bar */}
                    <div className="space-y-1.5 pt-1">
                      <div className="flex justify-between text-[11px] font-medium">
                        <span className="text-emerald-400">{percentClaimed}% Claimed</span>
                        <span className="text-white/60">Only {product.stock} units left</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-400 to-[#88B04B] rounded-full transition-all duration-500"
                          style={{ width: `${percentClaimed}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Claim Deal Action */}
                <div className="p-5 sm:p-6 pt-0">
                  <button
                    onClick={() => handleClaim(product)}
                    className={`w-full py-3 px-4 rounded-xs text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition shadow-md active:scale-95 ${
                      isAdded
                        ? "bg-emerald-500 text-black"
                        : "bg-white hover:bg-emerald-400 hover:text-black text-[#0F2F2A]"
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4 stroke-[2.5]" />
                        <span>Deal Added to Bag</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>Claim Flash Deal</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

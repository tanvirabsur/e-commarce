"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, Check, Minus, Plus, ShieldCheck, Box, Flame, ArrowUpRight } from "lucide-react";
import type { LighterProduct } from "@/lib/lighter-types";

export default function LighterQuickView({
  product,
  accentColor,
  onClose,
  onAddToBag,
  onOrderNow,
}: {
  product: LighterProduct | null;
  accentColor: string;
  onClose: () => void;
  onAddToBag: (product: LighterProduct, qty: number) => void;
  onOrderNow: (product: LighterProduct, qty: number) => void;
}) {
  const [selectedImage, setSelectedImage] = useState("");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedImage(product.imageUrl);
      setQty(1);
    }
  }, [product]);

  if (!product) return null;

  const images =
    product.gallery && product.gallery.length > 0 ? product.gallery : [product.imageUrl];
  const discountPct =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      <div className="fixed inset-0 bg-[#171512]/55 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#FFFFFF] border border-[#E4DDD0] text-[#171512] grid grid-cols-1 md:grid-cols-12 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 flex items-center justify-center bg-[#FAF8F4] border border-[#E4DDD0] text-[#635B4F] hover:text-[#171512] transition"
          aria-label="Close product view"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: Framed Studio Photo Column */}
        <div className="md:col-span-6 bg-[#F4F0E8] border-b md:border-b-0 md:border-r border-[#E4DDD0] p-4 sm:p-6 flex flex-col gap-3">
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#14120F]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selectedImage || product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <span
                className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FFFFFF]"
                style={{ backgroundColor: "#171512" }}
              >
                {product.badge}
              </span>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex gap-2">
              {images.map((url, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImage(url)}
                  className="w-16 aspect-[3/4] overflow-hidden border transition bg-[#14120F]"
                  style={{
                    borderColor: selectedImage === url ? accentColor : "#D8D0C2",
                    opacity: selectedImage === url ? 1 : 0.65,
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Specification & Order Column */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div>
              <p
                className="text-[10px] uppercase tracking-[0.28em] font-semibold"
                style={{ color: accentColor }}
              >
                {product.brand} · {product.category}
              </p>
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] leading-[1.1] mt-2 text-[#111011]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {product.name}
              </h2>

              <div className="flex items-baseline gap-3 mt-4 pb-4 border-b border-[#E6DFD3]">
                <span className="text-2xl font-semibold tabular-nums text-[#171512]">
                  ৳{product.price.toLocaleString()}
                </span>
                {product.compareAtPrice && product.compareAtPrice > product.price && (
                  <>
                    <span className="text-sm text-[#958B7B] line-through tabular-nums">
                      ৳{product.compareAtPrice.toLocaleString()}
                    </span>
                    <span
                      className="text-[10px] uppercase tracking-[0.16em] font-semibold px-2 py-0.5 border"
                      style={{ color: accentColor, borderColor: `${accentColor}66` }}
                    >
                      Save {discountPct}%
                    </span>
                  </>
                )}
              </div>
            </div>

            <p className="text-[13px] text-[#554E43] leading-relaxed">{product.description}</p>

            {/* Technical Specs Hairline Grid */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 py-3.5 border-y border-[#E6DFD3] text-xs">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#887E6E] block">
                  Finish
                </span>
                <span className="text-[#171512] font-medium">{product.finish}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#887E6E] block">
                  Fuel Core
                </span>
                <span className="text-[#171512] font-medium">{product.fuelType}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#887E6E] block">
                  Dimensions
                </span>
                <span className="text-[#171512] font-medium tabular-nums">{product.dimensions}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#887E6E] block">
                  Weight
                </span>
                <span className="text-[#171512] font-medium tabular-nums">{product.weight}</span>
              </div>
            </div>

            <ul className="space-y-2">
              {product.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-[#433D34]">
                  <Check className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: accentColor }} />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center border border-[#D8D0C2] bg-[#FAF8F4]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-2.5 text-[#635B4F] hover:text-[#171512] transition"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-xs font-semibold tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(Math.max(1, product.stock), q + 1))}
                  className="p-2.5 text-[#635B4F] hover:text-[#171512] transition"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <span className="text-[11px] text-[#7A7163]">
                {product.stock > 0 ? (
                  <>
                    <span className="text-[#171512] font-semibold">{product.stock}</span> in stock ·
                    SKU <span className="font-mono">{product.sku}</span>
                  </>
                ) : (
                  <span className="text-red-600">Currently Out of Stock</span>
                )}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={product.stock <= 0}
                onClick={() => {
                  onAddToBag(product, qty);
                  onClose();
                }}
                className="py-3 px-4 border text-[11px] font-semibold uppercase tracking-[0.2em] transition hover:bg-[#FAF8F4] disabled:opacity-40"
                style={{ borderColor: "#171512", color: "#171512" }}
              >
                Add to Bag
              </button>
              <button
                type="button"
                disabled={product.stock <= 0}
                onClick={() => {
                  onOrderNow(product, qty);
                  onClose();
                }}
                className="ember-btn-sheen py-3 px-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFFFFF] transition hover:opacity-90 disabled:opacity-40"
                style={{ backgroundColor: accentColor }}
              >
                Order Now (COD)
              </button>
            </div>

            <div className="flex items-center justify-between pt-2 text-[10px] text-[#7A7163]">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" style={{ color: accentColor }} />
                Open-box inspection
              </span>
              <span className="flex items-center gap-1.5">
                <Box className="w-3.5 h-3.5" style={{ color: accentColor }} />
                Gift box included
              </span>
              <span className="flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5" style={{ color: accentColor }} />
                Ships dry safely
              </span>
            </div>

            <Link
              href={`/lighter/products/${product.slug}`}
              onClick={onClose}
              className="flex items-center justify-center gap-1.5 pt-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#111011] hover:text-[#A4004F] transition"
            >
              <span>View Full Product Page</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

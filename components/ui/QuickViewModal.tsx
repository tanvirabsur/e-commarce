"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, Star, ShieldCheck, Heart, ShoppingBag, Truck, RefreshCw, Check, ArrowRight } from "lucide-react";
import { Product } from "@/lib/types";

interface QuickViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  onAddToCart: (product: { id: string; name: string; price: number; img?: string; qty?: number }) => void;
  onOpenCart?: () => void;
}

export default function QuickViewModal({
  isOpen,
  onClose,
  product,
  onAddToCart,
  onOpenCart,
}: QuickViewModalProps) {
  const [selectedImg, setSelectedImg] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [added, setAdded] = useState<boolean>(false);

  useEffect(() => {
    if (product) {
      const primary = product.media.find((m) => m.isPrimary)?.url || product.media[0]?.url || "";
      setSelectedImg(primary);
      setQuantity(1);
      setAdded(false);

      if (product.categorySlug === "footwear") {
        setSelectedSize("EU 42");
      } else if (product.categorySlug === "apparel") {
        setSelectedSize("L");
      } else {
        setSelectedSize("Standard");
      }
    }
  }, [product]);

  if (!isOpen || !product) return null;

  const sizes =
    product.categorySlug === "footwear"
      ? ["EU 40", "EU 41", "EU 42", "EU 43", "EU 44"]
      : product.categorySlug === "apparel"
      ? ["S", "M", "L", "XL", "XXL"]
      : ["Standard Fit"];

  const handleAdd = () => {
    onAddToCart({
      id: product.id,
      name: `${product.name} (${selectedSize})`,
      price: product.price,
      img: selectedImg || product.media[0]?.url,
      qty: quantity,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    onAddToCart({
      id: product.id,
      name: `${product.name} (${selectedSize})`,
      price: product.price,
      img: selectedImg || product.media[0]?.url,
      qty: quantity,
    });
    onClose();
    if (onOpenCart) onOpenCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs animate-fade-in font-sans">
      <div 
        className="relative w-full max-w-4xl bg-white rounded-xs shadow-2xl border border-[#E3EAE4] overflow-hidden flex flex-col md:flex-row max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#0F2F2A] flex items-center justify-center shadow-xs transition z-20"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Column: Image Gallery (5 cols) */}
        <div className="md:w-1/2 p-5 sm:p-6 bg-[#F5F8F5] flex flex-col justify-between space-y-4">
          <div className="aspect-[4/5] w-full rounded-xs overflow-hidden bg-white border border-[#E3EAE4] relative">
            <img
              src={selectedImg || product.media[0]?.url}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="absolute top-3 left-3 bg-[#0F2F2A] text-white text-[10px] font-bold px-2.5 py-1 rounded-xs uppercase tracking-wider">
                {Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}% OFF
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {product.media.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {product.media.map((med, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImg(med.url)}
                  className={`w-14 h-14 rounded-xs overflow-hidden border-2 transition shrink-0 ${
                    selectedImg === med.url ? "border-[#2F6F4E]" : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={med.url} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Product Actions (7 cols) */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-5 bg-white">
          <div className="space-y-4">
            {/* Merchant and Rating */}
            <div className="flex items-center justify-between text-xs">
              <Link
                href={`/stores/${product.storeSlug}`}
                className="text-[#2F6F4E] font-bold uppercase tracking-wider text-[11px] hover:underline flex items-center gap-1"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{product.sellerName}</span>
              </Link>

              <div className="flex items-center gap-1 text-amber-500 font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span className="text-[#0F2F2A]">{product.rating.toFixed(1)}</span>
                <span className="text-gray-400 font-normal">({product.reviewCount} reviews)</span>
              </div>
            </div>

            {/* Title */}
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F2F2A] tracking-tight leading-snug">
              {product.name}
            </h2>

            {/* Price */}
            <div className="flex items-baseline gap-2.5 pt-1 border-b border-[#F0F4F0] pb-3">
              <span className="text-2xl font-extrabold text-[#0F2F2A] font-serif sm:font-sans">
                ৳ {product.price.toLocaleString("en-BD")}
              </span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <span className="text-sm text-gray-400 line-through">
                  ৳ {product.compareAtPrice.toLocaleString("en-BD")}
                </span>
              )}
              <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-xs ml-auto">
                In Stock • COD Ready
              </span>
            </div>

            {/* Short description */}
            <p className="text-xs text-[#556961] leading-relaxed line-clamp-3">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-[#0F2F2A]">Select Variant / Size:</span>
                <span className="text-[#2F6F4E] font-medium">{selectedSize}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-3 py-1.5 rounded-xs text-xs font-semibold transition border ${
                      selectedSize === s
                        ? "bg-[#0F2F2A] text-white border-[#0F2F2A]"
                        : "bg-[#FAFCF9] text-[#556961] border-[#E0E8E1] hover:border-[#2F6F4E]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs font-bold text-[#0F2F2A]">Quantity:</span>
              <div className="flex items-center border border-[#E0E8E1] rounded-xs bg-[#FAFCF9]">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-1 text-slate-600 hover:text-black font-bold"
                >
                  -
                </button>
                <span className="px-3 py-1 text-xs font-bold text-[#0F2F2A]">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-1 text-slate-600 hover:text-black font-bold"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons & Guarantees */}
          <div className="space-y-3 pt-4 border-t border-[#F0F4F0]">
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleAdd}
                className={`py-3 px-4 rounded-xs text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition shadow-xs ${
                  added
                    ? "bg-emerald-600 text-white"
                    : "bg-[#FAFCF9] hover:bg-[#EAEFEA] text-[#0F2F2A] border border-[#E0E8E1]"
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4 stroke-[2.5]" />
                    <span>Added ✓</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>

              <button
                onClick={handleBuyNow}
                className="py-3 px-4 rounded-xs text-xs font-bold uppercase tracking-wider bg-[#0F2F2A] hover:bg-[#2F6F4E] text-white flex items-center justify-center gap-2 transition shadow-md active:scale-95"
              >
                <span>Order with COD</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick Micro Guarantees */}
            <div className="grid grid-cols-2 gap-2 text-[11px] text-[#556961] pt-1">
              <div className="flex items-center gap-1.5">
                <Check className="w-3 h-3 text-[#2F6F4E] shrink-0" />
                <span>Open-Box Doorstep Inspection</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Truck className="w-3 h-3 text-[#2F6F4E] shrink-0" />
                <span>48-72h Nationwide Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CheckCircle2, X } from "lucide-react";

interface PurchaseEvent {
  customer: string;
  location: string;
  productName: string;
  slug: string;
  price: number;
  timeAgo: string;
  img: string;
}

const RECENT_PURCHASES: PurchaseEvent[] = [
  {
    customer: "Nusrat J.",
    location: "Dhanmondi, Dhaka",
    productName: "Pure Mulberry Rajshahi Silk Handwoven Saree",
    slug: "pure-mulberry-rajshahi-silk-saree-crimson",
    price: 6800,
    timeAgo: "2 mins ago",
    img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=200&q=80",
  },
  {
    customer: "Tanvir A.",
    location: "Uttara Sector 7, Dhaka",
    productName: "Casual Retro Runner Sneakers",
    slug: "casual-retro-runner-sneakers",
    price: 2450,
    timeAgo: "4 mins ago",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=200&q=80",
  },
  {
    customer: "Sayed M.",
    location: "Nasirabad, Chittagong",
    productName: "Acoustic Pro Wireless Earbuds - ANC",
    slug: "acoustic-pro-wireless-earbuds-anc",
    price: 2450,
    timeAgo: "9 mins ago",
    img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=200&q=80",
  },
  {
    customer: "Farhana B.",
    location: "Mirpur-1, Dhaka",
    productName: "Artisan Cyan Canvas Shopper Tote",
    slug: "artisan-cyan-canvas-shopper-tote",
    price: 1650,
    timeAgo: "14 mins ago",
    img: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=200&q=80",
  },
];

export default function LivePurchaseNotifier() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;

    // Show initial notification after 3.5 seconds
    const initialTimer = setTimeout(() => {
      setVisible(true);
    }, 3500);

    // Rotate notification every 14 seconds
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % RECENT_PURCHASES.length);
        setVisible(true);
      }, 1000);
    }, 14000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [dismissed]);

  if (dismissed || !visible) return null;

  const current = RECENT_PURCHASES[currentIndex];

  return (
    <div className="fixed bottom-5 left-5 z-40 max-w-sm hidden sm:block animate-fade-in font-sans">
      <div className="bg-white/95 backdrop-blur-md border border-[#E0E8E1] rounded-xs p-3.5 shadow-xl flex items-center gap-3 relative group hover:border-[#2F6F4E]/40 transition">
        {/* Dismiss Button */}
        <button
          onClick={() => setDismissed(true)}
          className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-white border border-gray-200 text-gray-400 hover:text-black flex items-center justify-center shadow-xs text-xs opacity-0 group-hover:opacity-100 transition"
          aria-label="Dismiss notification"
        >
          <X className="w-3 h-3" />
        </button>

        {/* Thumbnail */}
        <Link href={`/products/${current.slug}`} className="shrink-0">
          <img
            src={current.img}
            alt={current.productName}
            className="w-12 h-12 rounded-xs object-cover bg-gray-100 border border-gray-100"
          />
        </Link>

        {/* Info */}
        <div className="flex-1 min-w-0 text-xs">
          <p className="text-[11px] text-gray-500 flex items-center gap-1">
            <span className="font-semibold text-[#0F2F2A]">{current.customer}</span>
            <span>in {current.location}</span>
          </p>

          <Link href={`/products/${current.slug}`} className="block">
            <p className="font-bold text-[#0F2F2A] hover:text-[#2F6F4E] truncate text-[11px] mt-0.5">
              Purchased {current.productName}
            </p>
          </Link>

          <div className="flex items-center gap-2 mt-1 text-[10px]">
            <span className="text-[#2F6F4E] font-bold flex items-center gap-0.5">
              <CheckCircle2 className="w-3 h-3" />
              <span>Verified COD Order</span>
            </span>
            <span className="text-gray-400">• {current.timeAgo}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

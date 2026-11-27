"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

interface FooterProps {
  onCategoryClick?: (categoryId: string) => void;
}

export default function Footer({ onCategoryClick }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer id="footer" className="relative overflow-hidden bg-black text-slate-200 pt-20 pb-12 border-t border-white/20 text-xs min-h-[460px] flex flex-col justify-between font-sans">
      {/* Full-Bleed Ambient Footer Video (Fully Visible & Vibrant) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none filter brightness-95 contrast-[1.05]"
      >
        <source src="/Video-Assets/footer.mp4" type="video/mp4" />
      </video>

      {/* Minimal Dark Gradient for Clear Video Visibility & Crisp Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/65 pointer-events-none" />

      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/20 relative z-10 w-full">
        {/* Brand & Newsletter (5 cols) */}
        <div className="md:col-span-5 space-y-4 pr-0 sm:pr-8">
          <Link href="/" className="inline-block">
            <span className="font-extrabold text-2xl text-white tracking-tight font-serif sm:font-sans drop-shadow-md">
              Elyqor Studio
            </span>
          </Link>
          <p className="text-slate-200 text-xs leading-relaxed max-w-sm drop-shadow-sm">
            Experience a new standard of social commerce in Bangladesh. Verified authentic merchants with nationwide delivery and quality guarantee.
          </p>

          {/* Newsletter Input */}
          <form onSubmit={handleSubscribe} className="pt-2 max-w-sm">
            {subscribed ? (
              <div className="bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 p-3 rounded-lg flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Thank you for subscribing to Elyqor Studio VIP updates!</span>
              </div>
            ) : (
              <div className="bg-black/50 hover:bg-black/60 backdrop-blur-xl border border-white/25 rounded-lg p-1.5 flex items-center justify-between transition shadow-xl">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="bg-transparent text-xs text-white placeholder:text-slate-300 px-3.5 py-1.5 focus:outline-none flex-1"
                  required
                />
                <button
                  type="submit"
                  className="bg-white hover:bg-emerald-400 hover:text-black text-[#0F2F2A] font-bold text-xs px-5 py-2 rounded-md transition shrink-0 shadow-md uppercase tracking-wider"
                >
                  Submit
                </button>
              </div>
            )}
          </form>
        </div>

        {/* POPULAR Columns (2 cols) */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="text-white font-bold text-xs uppercase tracking-wider drop-shadow-sm">POPULAR</h4>
          <ul className="space-y-2 text-slate-200 text-xs drop-shadow-xs">
            <li>
              <button 
                onClick={() => onCategoryClick && onCategoryClick("footwear")} 
                className="hover:text-emerald-300 transition text-left"
              >
                Shoes & Sneakers
              </button>
            </li>
            <li>
              <button 
                onClick={() => onCategoryClick && onCategoryClick("apparel")} 
                className="hover:text-emerald-300 transition text-left"
              >
                Apparel & Tops
              </button>
            </li>
            <li>
              <button 
                onClick={() => onCategoryClick && onCategoryClick("traditional-fashion")} 
                className="hover:text-emerald-300 transition text-left"
              >
                Artisan Silk
              </button>
            </li>
            <li>
              <button 
                onClick={() => onCategoryClick && onCategoryClick("bags")} 
                className="hover:text-emerald-300 transition text-left"
              >
                Canvas Bags & Totes
              </button>
            </li>
            <li>
              <button 
                onClick={() => onCategoryClick && onCategoryClick("audio")} 
                className="hover:text-emerald-300 transition text-left"
              >
                Audio & Gadgets
              </button>
            </li>
          </ul>
        </div>

        {/* PAGES Column (2 cols) */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="text-white font-bold text-xs uppercase tracking-wider drop-shadow-sm">PAGES</h4>
          <ul className="space-y-2 text-slate-200 text-xs drop-shadow-xs">
            <li><Link href="/about" className="hover:text-emerald-300 transition">About Studio</Link></li>
            <li><Link href="/#new-collection" className="hover:text-emerald-300 transition">All Category</Link></li>
            <li><Link href="/#new-collection" className="hover:text-emerald-300 transition">All Products</Link></li>
            <li><Link href="/#promo-sale" className="hover:text-emerald-300 transition">Special Events</Link></li>
            <li><Link href="/contact" className="hover:text-emerald-300 transition">Contact Concierge</Link></li>
            <li><Link href="/login" className="hover:text-emerald-300 transition">Customer Sign In</Link></li>
            <li><Link href="/seller" className="hover:text-emerald-300 transition">Merchant Hub</Link></li>
          </ul>
        </div>

        {/* STUDY / HELP Column (3 cols) */}
        <div className="md:col-span-3 space-y-3">
          <h4 className="text-white font-bold text-xs uppercase tracking-wider drop-shadow-sm">STUDY & SUPPORT</h4>
          <ul className="space-y-2 text-slate-200 text-xs drop-shadow-xs">
            <li><Link href="/tracking" className="hover:text-emerald-300 transition">Track Courier Package</Link></li>
            <li><Link href="/faq" className="hover:text-emerald-300 transition">FAQ & Customer Helpline</Link></li>
            <li><Link href="/admin" className="hover:text-emerald-300 transition">Platform Console</Link></li>
            <li><Link href="/stores/apex-gadgets-lab" className="hover:text-emerald-300 transition">Merchant Directory</Link></li>
            <li><Link href="/register" className="hover:text-emerald-300 transition">Register as Merchant</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-300 text-[11px] relative z-10 w-full drop-shadow-xs">
        <p>© 2026 Elyqor Technologies Ltd. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Link href="/sitemap.xml" target="_blank" className="hover:text-white hover:underline">XML Sitemap</Link>
          <Link href="/robots.txt" target="_blank" className="hover:text-white hover:underline">Robots.txt</Link>
        </div>
      </div>
    </footer>
  );
}

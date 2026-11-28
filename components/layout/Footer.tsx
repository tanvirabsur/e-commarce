"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, ShieldCheck, Truck, RefreshCw, Send, ArrowRight } from "lucide-react";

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
    <footer id="footer" className="relative overflow-hidden bg-black text-slate-200 pt-16 pb-10 border-t border-white/15 text-xs min-h-[480px] flex flex-col justify-between font-sans">
      {/* Full-Bleed Ambient Footer Video (Vibrant & Visible) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none filter brightness-90 contrast-[1.05]"
      >
        <source src="/Video-Assets/footer.mp4" type="video/mp4" />
      </video>

      {/* Modern Transparent Gradient & Subtle Glass Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/70 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,transparent_30%,rgba(0,0,0,0.6)_100%)] pointer-events-none" />

      {/* Main Transparent Content Grid */}
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 relative z-10 w-full">
        {/* Top Service & Trust Assurance Strip (Glassmorphic) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pb-10 border-b border-white/15 text-white/90">
          <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-sm p-3.5">
            <div className="w-9 h-9 rounded-sm bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-xs text-white">Nationwide COD</p>
              <p className="text-[11px] text-white/60">48-72h Doorstep Delivery</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-sm p-3.5">
            <div className="w-9 h-9 rounded-sm bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-xs text-white">Open Box Inspection</p>
              <p className="text-[11px] text-white/60">Check before payment</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-sm p-3.5">
            <div className="w-9 h-9 rounded-sm bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-xs text-white">7-Day Free Exchange</p>
              <p className="text-[11px] text-white/60">Hassle-free direct return</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-sm p-3.5">
            <div className="w-9 h-9 rounded-sm bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <span className="text-base font-bold text-emerald-400">৳</span>
            </div>
            <div>
              <p className="font-bold text-xs text-white">Verified Local Artisans</p>
              <p className="text-[11px] text-white/60">100% Certified authentic</p>
            </div>
          </div>
        </div>

        {/* Middle Navigation & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-10 border-b border-white/15">
          {/* Brand & Newsletter (5 cols) */}
          <div className="md:col-span-5 space-y-4 pr-0 sm:pr-8">
            <Link href="/" className="inline-block">
              <span className="font-extrabold text-2xl text-white tracking-tight font-serif sm:font-sans drop-shadow-md">
                Elyqor Studio
              </span>
            </Link>
            <p className="text-white/75 text-xs leading-relaxed max-w-sm">
              Discover curated luxury fashion, artisan leather, and handwoven silks directly from certified merchants across Bangladesh. Built with certified doorstep inspection.
            </p>

            {/* Newsletter Subscription with Transparent Styling */}
            <form onSubmit={handleSubscribe} className="pt-2 max-w-md">
              <p className="text-[11px] uppercase tracking-wider font-semibold text-emerald-400 mb-2">
                Join Elyqor Private Circle
              </p>
              {subscribed ? (
                <div className="bg-emerald-950/70 border border-emerald-500/50 text-emerald-300 p-3 rounded-sm flex items-center gap-2 backdrop-blur-md">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-xs">You are now subscribed to Elyqor private drops and VIP edits.</span>
                </div>
              ) : (
                <div className="bg-white/10 hover:bg-white/15 backdrop-blur-xl border border-white/20 rounded-sm p-1.5 flex items-center justify-between transition shadow-xl focus-within:border-emerald-400/80">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email for private drop alerts..."
                    className="bg-transparent text-xs text-white placeholder:text-white/50 px-3.5 py-1.5 focus:outline-none flex-1"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-white hover:bg-emerald-400 hover:text-black text-[#0F2F2A] font-bold text-xs px-5 py-2 rounded-xs transition shrink-0 shadow-md uppercase tracking-wider inline-flex items-center gap-1.5"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* SHOPPING CATEGORIES (2 cols) */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">POPULAR EDITS</h4>
            <ul className="space-y-2 text-white/70 text-xs">
              <li>
                <button 
                  onClick={() => onCategoryClick && onCategoryClick("footwear")} 
                  className="hover:text-emerald-300 hover:translate-x-0.5 transition-all text-left"
                >
                  Shoes & Sneakers
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onCategoryClick && onCategoryClick("apparel")} 
                  className="hover:text-emerald-300 hover:translate-x-0.5 transition-all text-left"
                >
                  Apparel & Tops
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onCategoryClick && onCategoryClick("traditional-fashion")} 
                  className="hover:text-emerald-300 hover:translate-x-0.5 transition-all text-left"
                >
                  Artisan Silk & Sarees
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onCategoryClick && onCategoryClick("bags")} 
                  className="hover:text-emerald-300 hover:translate-x-0.5 transition-all text-left"
                >
                  Canvas Bags & Totes
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onCategoryClick && onCategoryClick("audio")} 
                  className="hover:text-emerald-300 hover:translate-x-0.5 transition-all text-left"
                >
                  Audio & Wearables
                </button>
              </li>
            </ul>
          </div>

          {/* PAGES & STUDIO (2 cols) */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">STUDIO</h4>
            <ul className="space-y-2 text-white/70 text-xs">
              <li><Link href="/shop" className="hover:text-emerald-300 hover:translate-x-0.5 transition-all inline-block font-semibold">Shop All Products</Link></li>
              <li><Link href="/lookbook" className="hover:text-emerald-300 hover:translate-x-0.5 transition-all inline-block">Editorial Lookbook</Link></li>
              <li><Link href="/stores" className="hover:text-emerald-300 hover:translate-x-0.5 transition-all inline-block">Verified Stores</Link></li>
              <li><Link href="/about" className="hover:text-emerald-300 hover:translate-x-0.5 transition-all inline-block">About Elyqor</Link></li>
              <li><Link href="/contact" className="hover:text-emerald-300 hover:translate-x-0.5 transition-all inline-block">Contact Concierge</Link></li>
              <li><Link href="/seller" className="hover:text-emerald-300 hover:translate-x-0.5 transition-all inline-block">Merchant Hub</Link></li>
              <li><Link href="/register" className="hover:text-emerald-300 hover:translate-x-0.5 transition-all inline-block">Become a Merchant</Link></li>
            </ul>
          </div>

          {/* HELP & ORDER ASSURANCE (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">POLICIES & ASSURANCE</h4>
            <ul className="space-y-2 text-white/70 text-xs">
              <li><Link href="/inspection-guarantee" className="hover:text-emerald-300 hover:translate-x-0.5 transition-all inline-block font-semibold">Doorstep Inspection Policy</Link></li>
              <li><Link href="/shipping-policy" className="hover:text-emerald-300 hover:translate-x-0.5 transition-all inline-block">Shipping & Delivery Policy</Link></li>
              <li><Link href="/returns" className="hover:text-emerald-300 hover:translate-x-0.5 transition-all inline-block">7-Day Return & Exchange</Link></li>
              <li><Link href="/merchant-policy" className="hover:text-emerald-300 hover:translate-x-0.5 transition-all inline-block">Merchant Code of Conduct</Link></li>
              <li><Link href="/tracking" className="hover:text-emerald-300 hover:translate-x-0.5 transition-all inline-block">Live Courier Radar</Link></li>
              <li><Link href="/faq" className="hover:text-emerald-300 hover:translate-x-0.5 transition-all inline-block">FAQ & Shopping Help</Link></li>
            </ul>

            {/* Support Callout */}
            <div className="pt-2 text-[11px] text-white/60">
              <p className="font-semibold text-white/80">Customer Helpline:</p>
              <p>concierge@elyqor.com • +880 1800-ELYQOR</p>
            </div>
          </div>
        </div>

        {/* Payment Partners & Security Trust Bar */}
        <div className="py-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 text-[11px] text-white/60">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-white/40 uppercase tracking-wider text-[10px] mr-1">Accepted Payment Methods:</span>
            <span className="px-2.5 py-1 bg-white/10 rounded-xs border border-white/15 text-white/80 font-medium">Cash on Delivery</span>
            <span className="px-2.5 py-1 bg-white/10 rounded-xs border border-white/15 text-pink-300 font-medium">bKash</span>
            <span className="px-2.5 py-1 bg-white/10 rounded-xs border border-white/15 text-orange-300 font-medium">Nagad</span>
            <span className="px-2.5 py-1 bg-white/10 rounded-xs border border-white/15 text-blue-300 font-medium">Visa</span>
            <span className="px-2.5 py-1 bg-white/10 rounded-xs border border-white/15 text-red-300 font-medium">Mastercard</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-white/80 font-medium">Bangladeshi Taka (BDT ৳) • Certified SSL Checkout</span>
          </div>
        </div>

        {/* Bottom Copyright & Legal Strip */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-white/50 text-[11px]">
          <p>© 2026 Elyqor Technologies Ltd. All rights reserved. Dhaka, Bangladesh.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-white transition">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-white transition">Terms of Service</Link>
            <Link href="/returns" className="hover:text-white transition">Return Policy</Link>
            <Link href="/shipping-policy" className="hover:text-white transition">Shipping Policy</Link>
            <Link href="/cookie-policy" className="hover:text-white transition">Cookie Policy</Link>
            <Link href="/merchant-policy" className="hover:text-white transition">Merchant Policy</Link>
            <Link href="/sitemap.xml" target="_blank" className="hover:text-white transition">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

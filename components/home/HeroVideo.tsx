"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HeroVideo() {
  return (
    <section className="relative w-full overflow-hidden bg-black text-white min-h-[580px] sm:min-h-[660px] lg:h-[82vh] max-h-[840px] flex items-center">
      {/* Full-Bleed Ambient Hero Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none filter brightness-[0.80] contrast-[1.08] scale-[1.02]"
      >
        <source src="/Video-Assets/hero.mp4" type="video/mp4" />
      </video>

      {/* Sophisticated Dual Gradient & Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/60 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.45)_100%)] pointer-events-none" />

      {/* Hero Content Canvas */}
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 relative z-10 w-full py-16 sm:py-24 flex flex-col justify-between h-full">
        {/* Central Typography & Action Group */}
        <div className="my-auto pt-6 sm:pt-10 max-w-3xl space-y-5">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.05] drop-shadow-md">
            Refined Style.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-emerald-300">
              Effortless Living.
            </span>
          </h1>

          <p className="text-xs sm:text-base text-white/80 max-w-xl font-normal leading-relaxed">
            Discover curated luxury fashion, handwoven silks, and artisan leather from verified social merchants across Bangladesh. Built with certified quality inspection.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-3">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-white hover:bg-emerald-400 hover:text-black text-[#0F2F2A] text-xs font-bold px-7 py-3.5 rounded-md transition-all duration-200 shadow-xl tracking-wider uppercase btn-press-effect"
            >
              <span>SHOP NEW DROPS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/lookbook"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white backdrop-blur-xl border border-white/25 text-xs font-semibold px-6 py-3.5 rounded-md transition-all duration-200 tracking-wider uppercase"
            >
              <span>EXPLORE LOOKBOOK</span>
            </Link>
          </div>
        </div>

        {/* Bottom Luxury Features Strip */}
        <div className="pt-8 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          <div className="space-y-0.5">
            <p className="text-[10px] uppercase tracking-wider text-emerald-400 font-bold">01 / Authenticity</p>
            <p className="font-semibold text-white/90">100% Verified Merchants</p>
          </div>
          <div className="space-y-0.5">
            <p className="text-[10px] uppercase tracking-wider text-emerald-400 font-bold">02 / Assurance</p>
            <p className="font-semibold text-white/90">Inspect Before Payment</p>
          </div>
          <div className="space-y-0.5 hidden md:block">
            <p className="text-[10px] uppercase tracking-wider text-emerald-400 font-bold">03 / Logistics</p>
            <p className="font-semibold text-white/90">Fast Nationwide Shipping</p>
          </div>
          <div className="space-y-0.5 hidden md:block text-right">
            <p className="text-[10px] uppercase tracking-wider text-white/60 font-medium">Scroll to explore</p>
            <p className="font-semibold text-white/90">Summer Collections ↓</p>
          </div>
        </div>
      </div>
    </section>
  );
}

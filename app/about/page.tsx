"use client";

import Link from "next/link";
import { 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Sparkles, 
  Award, 
  HeartHandshake, 
  ArrowRight,
  Store,
  Users,
  CheckCircle2,
  MapPin
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAFCF9] text-[#0F2F2A] flex flex-col font-sans selection:bg-[#2F6F4E] selection:text-white antialiased">
      <Navbar />

      <main className="flex-1 w-full">
        {/* 1. CINEMATIC HERO SECTION */}
        <section className="relative w-full overflow-hidden bg-black text-white min-h-[480px] sm:min-h-[560px] flex items-center">
          {/* Ambient Background Image */}
          <div className="absolute inset-0 z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2000&q=85"
              alt="Elyqor Atelier Studio"
              className="w-full h-full object-cover object-center filter brightness-[0.38] contrast-[1.10]"
            />
            {/* Dark Pine & Noir Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/75" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(15,47,42,0.65),transparent_70%)]" />
          </div>

          {/* Hero Content */}
          <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 relative z-10 w-full py-16 sm:py-24 space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-xs text-[11px] font-bold uppercase tracking-widest text-emerald-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Our Philosophy & Heritage</span>
            </div>

            <h1 className="text-3xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.05] font-serif sm:font-sans max-w-4xl">
              Rooted in Craft.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-emerald-300">
                Engineered for Tomorrow.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed font-normal">
              Elyqor is Bangladesh&apos;s premier social commerce marketplace, bridging generational handloom masters, indigenous leathercraft ateliers, and verified tech curators with modern, discerning patrons.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider">
              <Link
                href="/#new-collection"
                className="inline-flex items-center gap-2 bg-white hover:bg-emerald-400 hover:text-black text-[#0F2F2A] px-7 py-3.5 rounded-xs transition shadow-lg btn-press-effect"
              >
                <span>Discover Collections</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/seller"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 px-6 py-3.5 rounded-xs transition backdrop-blur-md"
              >
                <span>Partner as Merchant</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 2. LIVE IMPACT METRICS BAR */}
        <section className="bg-[#0F2F2A] text-white border-y border-[#2F6F4E]/30 py-8">
          <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center lg:text-left">
            <div className="space-y-1">
              <p className="text-2xl sm:text-4xl font-extrabold text-emerald-400 font-sans">64 Districts</p>
              <p className="text-xs text-white/75 font-medium">Nationwide Doorstep Delivery</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl sm:text-4xl font-extrabold text-emerald-400 font-sans">100%</p>
              <p className="text-xs text-white/75 font-medium">Unboxing Inspection Guarantee</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl sm:text-4xl font-extrabold text-emerald-400 font-sans">48 Hours</p>
              <p className="text-xs text-white/75 font-medium">Metropolitan Dispatch Speed</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl sm:text-4xl font-extrabold text-emerald-400 font-sans">12,000+</p>
              <p className="text-xs text-white/75 font-medium">Orders Delivered with COD</p>
            </div>
          </div>
        </section>

        {/* 3. OUR STORY & MANIFESTO */}
        <section className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Story Text (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs uppercase font-bold tracking-widest text-[#2F6F4E] block">
                The Elyqor Genesis
              </span>

              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2F2A] tracking-tight leading-tight font-serif sm:font-sans">
                Why we built a new benchmark for social commerce.
              </h2>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                <p>
                  For years, buying bespoke clothing, Rajshahi mulberry silk, or handcrafted leather online in Bangladesh felt like a gamble. Customers worried about fake copies, unfulfilled orders, and advance payment risks. At the same time, generational master artisans struggled against middlemen who took up to 70% of product margins.
                </p>
                <p>
                  Elyqor was created in 2026 to fundamentally solve both sides of this equation. We hand-verify every merchant&apos;s workshop, mandate strict quality inspection protocols, and introduced **100% Doorstep Inspection on Cash on Delivery**—giving buyers the freedom to verify their order in person before paying.
                </p>
                <p>
                  By taking zero predatory fees and providing integrated logistics via Steadfast and Paperfly, we empower local independent merchants to scale sustainably while giving customers a world-class luxury shopping experience.
                </p>
              </div>

              <div className="pt-2 flex items-center gap-6">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0F2F2A]">
                  <CheckCircle2 className="w-4 h-4 text-[#2F6F4E]" />
                  <span>Fair Merchant Direct Payouts</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#0F2F2A]">
                  <CheckCircle2 className="w-4 h-4 text-[#2F6F4E]" />
                  <span>Certified Anti-Counterfeit</span>
                </div>
              </div>
            </div>

            {/* Collage Imagery (5 cols) */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-56 sm:h-64 rounded-xs overflow-hidden shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80"
                    alt="Handloom Weaving"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="h-40 rounded-xs overflow-hidden shadow-sm bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80"
                    alt="Canvas Bags Atelier"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-6">
                <div className="h-40 rounded-xs overflow-hidden shadow-sm bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80"
                    alt="Leather Goods"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="h-56 sm:h-64 rounded-xs overflow-hidden shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80"
                    alt="Modern Creator Studio"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. THE 4 PILLARS OF ELYQOR */}
        <section className="bg-white border-t border-slate-200 py-16 sm:py-20">
          <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
            <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
              <span className="text-xs uppercase font-bold tracking-widest text-[#2F6F4E] block">
                The Standards We Uphold
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F2F2A] tracking-tight uppercase font-serif sm:font-sans">
                Our Core Commitments
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Every policy and partnership is designed around security, authenticity, and artisan respect.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Pillar 1 */}
              <div className="bg-[#FAFCF9] border border-slate-200 p-6 rounded-xs space-y-3 shadow-2xs hover:border-[#2F6F4E]/40 transition">
                <div className="w-10 h-10 rounded-xs bg-[#F1F7ED] text-[#2F6F4E] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm text-[#0F2F2A]">100% Verified Merchants</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  We reject drop-shipped clones and counterfeits. Each merchant must pass legal trade check and physical workshop verification.
                </p>
              </div>

              {/* Pillar 2 */}
              <div className="bg-[#FAFCF9] border border-slate-200 p-6 rounded-xs space-y-3 shadow-2xs hover:border-[#2F6F4E]/40 transition">
                <div className="w-10 h-10 rounded-xs bg-[#F1F7ED] text-[#2F6F4E] flex items-center justify-center">
                  <Truck className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm text-[#0F2F2A]">Doorstep COD Inspection</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  You are entitled to unbox and inspect your item before handing money to our courier. If it does not match, return it right on the spot.
                </p>
              </div>

              {/* Pillar 3 */}
              <div className="bg-[#FAFCF9] border border-slate-200 p-6 rounded-xs space-y-3 shadow-2xs hover:border-[#2F6F4E]/40 transition">
                <div className="w-10 h-10 rounded-xs bg-[#F1F7ED] text-[#2F6F4E] flex items-center justify-center">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm text-[#0F2F2A]">Ethical Artisan Remuneration</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  By cutting out predatory distributors, our artisan partners keep up to 90% of their retail sale price with direct bank and bKash settlements.
                </p>
              </div>

              {/* Pillar 4 */}
              <div className="bg-[#FAFCF9] border border-slate-200 p-6 rounded-xs space-y-3 shadow-2xs hover:border-[#2F6F4E]/40 transition">
                <div className="w-10 h-10 rounded-xs bg-[#F1F7ED] text-[#2F6F4E] flex items-center justify-center">
                  <RotateCcw className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm text-[#0F2F2A]">7-Day Hassle-Free Returns</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Wrong size or unexpected fabric defect? Our Dhaka concierge coordinates complimentary doorstep replacement within 7 days.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. DUAL CTA CALLOUT */}
        <section className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-16">
          <div className="bg-[#0F2F2A] rounded-xs p-8 sm:p-14 text-white relative overflow-hidden shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <span className="text-xs uppercase font-bold tracking-widest text-emerald-400">
                Experience Social Commerce
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight">
                Ready to explore certified artisan fashion?
              </h2>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-normal">
                Discover limited batch runway edits, heritage silks, and commuter essentials with zero payment risk.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                href="/#new-collection"
                className="px-8 py-3.5 rounded-xs bg-white hover:bg-emerald-400 hover:text-black text-[#0F2F2A] font-extrabold text-xs uppercase tracking-wider transition shadow-md text-center"
              >
                Shop New Arrivals
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3.5 rounded-xs bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-xs uppercase tracking-wider transition text-center"
              >
                Contact Concierge
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

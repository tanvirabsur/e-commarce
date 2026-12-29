"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Gift, Package, ShieldCheck, Sparkles } from "lucide-react";
import type { LighterProduct } from "@/lib/lighter-types";
import { useLighter } from "./LighterProvider";
import LighterSubHeader from "./LighterSubHeader";
import LighterSubFooter from "./LighterSubFooter";
import { Reveal } from "./LighterMotion";

export default function LighterGiftSets({
  giftProducts,
  allProducts,
}: {
  giftProducts: LighterProduct[];
  allProducts: LighterProduct[];
}) {
  const { config, addToBag, orderNow, setGiftNote, showToast } = useLighter();
  const accent = config.accentColor || "#A4004F";

  const [recipient, setRecipient] = useState("Arif");
  const [sender, setSender] = useState("From Dhaka, with appreciation");
  const [message, setMessage] = useState("Crafted to last — may it always spark good conversations.");

  const showcase = giftProducts.length > 0 ? giftProducts : allProducts.slice(0, 4);

  const saveCardToBag = () => {
    setGiftNote(`To ${recipient}: ${message} — ${sender}`);
    showToast("Complimentary gift note saved for checkout");
  };

  return (
    <div
      className="min-h-screen bg-[#FAF9F7] text-[#111011]"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <LighterSubHeader />

      {/* Full-Bleed Editorial Hero */}
      <section className="relative w-full min-h-[60vh] lg:min-h-[68vh] flex items-center overflow-hidden bg-[#121010]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/lighter/prod-antique-giftset.jpg"
          alt="Luxury collector lighter velvet gift set"
          className="absolute inset-0 w-full h-full object-cover object-center ember-hero-drift"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(14,11,12,0.92) 0%, rgba(14,11,12,0.68) 50%, rgba(14,11,12,0.22) 100%)",
          }}
        />
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-20">
          <div className="max-w-xl space-y-5">
            <p className="text-[11px] uppercase tracking-[0.32em] font-bold text-[#FF7AB5]">
              Gifting Atelier
            </p>
            <h1
              className="text-4xl sm:text-6xl lg:text-[68px] font-bold leading-[1.0] tracking-[-0.035em] text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <span className="block overflow-hidden">
                <span className="ember-mask-line">Presented in Velvet.</span>
              </span>
              <span className="block overflow-hidden">
                <span className="ember-mask-line" style={{ animationDelay: "140ms" }}>
                  Remembered Long After.
                </span>
              </span>
            </h1>
            <p className="text-sm sm:text-base text-[#E6DEE2] leading-relaxed max-w-md">
              Rigid presentation boxes, matching brass fuel canisters, spare flints, and a
              complimentary handwritten cotton card.
            </p>
            <a
              href="#editions"
              className="ember-btn-sheen inline-flex items-center gap-2 px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.22em] text-white"
              style={{ backgroundColor: accent }}
            >
              <span>Shop Gift Boxes</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 3-Step Gifting Process */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 bg-[#FFFFFF] border border-[#E4DDDF] divide-y md:divide-y-0 md:divide-x divide-[#EAE4E6]">
          {[
            {
              num: "01",
              icon: Package,
              title: "Choose a Collector Box",
              desc: "Solid brass lighters nestled in espresso velvet alongside canisters and spare wicks.",
            },
            {
              num: "02",
              icon: Gift,
              title: "Personalize the Note Card",
              desc: "Complimentary thick cotton card inscribed with your recipient name and message.",
            },
            {
              num: "03",
              icon: ShieldCheck,
              title: "Discreet Open-Box Delivery",
              desc: "Double-sleeved courier protection across 64 districts with Cash on Delivery inspection.",
            },
          ].map((s) => (
            <div key={s.num} className="p-8 space-y-3">
              <div className="flex items-center justify-between">
                <span
                  className="text-3xl font-bold tracking-tighter"
                  style={{ color: accent, fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {s.num}
                </span>
                <s.icon className="w-5 h-5 text-[#7A7175]" strokeWidth={1.6} />
              </div>
              <h2
                className="text-lg font-bold text-[#111011]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {s.title}
              </h2>
              <p className="text-xs text-[#60585B] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Curated Gift Editions */}
      <section id="editions" className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-20 sm:py-24">
        <Reveal>
          <div className="pb-8 border-b border-[#E4DDDF] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] font-bold" style={{ color: accent }}>
                Boxed Sets
              </p>
              <h2
                className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111011] mt-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Ready-to-Gift Editions
              </h2>
            </div>
            <Link href="/lighter" className="text-xs font-bold uppercase tracking-[0.2em] ember-link-underline text-[#111011]">
              All Lighters →
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10">
          {showcase.map((p, idx) => (
            <Reveal key={p.id} delay={idx * 90}>
              <div className="ember-product-card bg-[#FFFFFF] border border-[#E4DDDF] grid grid-cols-1 sm:grid-cols-12 overflow-hidden">
                <Link
                  href={`/lighter/products/${p.slug}`}
                  className="sm:col-span-5 relative aspect-[3/4] sm:aspect-auto overflow-hidden bg-[#141211]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />
                </Link>
                <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <p className="text-[10px] uppercase tracking-[0.26em] font-bold" style={{ color: accent }}>
                      {p.brand} · Gift Box
                    </p>
                    <Link
                      href={`/lighter/products/${p.slug}`}
                      className="block text-2xl font-bold tracking-[-0.025em] leading-tight text-[#111011] hover:text-[#A4004F] transition"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {p.name}
                    </Link>
                    <p className="text-xs text-[#5B5256] leading-relaxed">{p.description}</p>
                    <ul className="space-y-1.5 pt-2">
                      {p.features.slice(0, 3).map((f, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-[#332E30]">
                          <Check className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-[#EFE8EB]">
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className="text-2xl font-bold tabular-nums"
                        style={{ color: accent, fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {p.price.toLocaleString()} Tk
                      </span>
                      {p.compareAtPrice && p.compareAtPrice > p.price && (
                        <span className="text-xs text-[#9C9296] line-through tabular-nums">
                          {p.compareAtPrice.toLocaleString()} Tk
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => addToBag(p, 1)}
                        className="py-3 border-2 border-[#111011] text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#111011] hover:text-white transition"
                      >
                        Add to Bag
                      </button>
                      <button
                        type="button"
                        onClick={() => orderNow(p, 1)}
                        className="ember-btn-sheen py-3 text-white text-[10px] uppercase tracking-[0.2em] font-bold"
                        style={{ backgroundColor: accent }}
                      >
                        Order Gift
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Interactive Complimentary Gift Note Card Studio */}
      <section className="border-y border-[#E4DDDF] bg-[#F5F1F3] py-20 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.28em] font-bold flex items-center gap-2" style={{ color: accent }}>
              <Sparkles className="w-3.5 h-3.5" />
              Complimentary Touch
            </p>
            <h2
              className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111011] leading-none"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Personalize Your Gift Card
            </h2>
            <div className="space-y-3 text-xs">
              <div>
                <label className="uppercase tracking-[0.2em] font-bold text-[#6E6568] block mb-1.5">
                  Recipient Name
                </label>
                <input
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className="w-full bg-white border border-[#DCD3D7] px-3.5 py-2.5 text-sm text-[#111011] focus:outline-none focus:border-[#A4004F]"
                />
              </div>
              <div>
                <label className="uppercase tracking-[0.2em] font-bold text-[#6E6568] block mb-1.5">
                  Message
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-white border border-[#DCD3D7] px-3.5 py-2.5 text-sm text-[#111011] focus:outline-none focus:border-[#A4004F] resize-none"
                />
              </div>
              <div>
                <label className="uppercase tracking-[0.2em] font-bold text-[#6E6568] block mb-1.5">
                  Sign-off
                </label>
                <input
                  type="text"
                  value={sender}
                  onChange={(e) => setSender(e.target.value)}
                  className="w-full bg-white border border-[#DCD3D7] px-3.5 py-2.5 text-sm text-[#111011] focus:outline-none focus:border-[#A4004F]"
                />
              </div>
              <button
                type="button"
                onClick={saveCardToBag}
                className="ember-btn-sheen px-7 py-3.5 bg-[#111011] hover:bg-[#A4004F] text-white text-[11px] font-bold uppercase tracking-[0.22em] transition-colors"
              >
                Save Note to Order
              </button>
            </div>
          </div>

          {/* Live Cotton Stationery Preview */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="w-full max-w-lg bg-[#FFFDF9] border border-[#E1D8DC] p-10 sm:p-14 shadow-[0_32px_64px_-28px_rgba(17,16,17,0.22)] relative">
              <div
                className="border p-8 sm:p-10 text-center space-y-6"
                style={{ borderColor: `${accent}55` }}
              >
                <div
                  className="w-9 h-9 mx-auto flex items-center justify-center border-2 text-sm font-bold"
                  style={{
                    borderColor: accent,
                    color: accent,
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  {config.monogram || "E"}
                </div>
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#7A7175]">
                  For {recipient || "Someone Special"}
                </p>
                <p
                  className="text-xl sm:text-2xl font-medium text-[#171516] leading-relaxed"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  &ldquo;{message || "Your personal note appears here."}&rdquo;
                </p>
                <div className="h-px w-12 mx-auto" style={{ backgroundColor: accent }} />
                <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#5E5559]">
                  {sender}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LighterSubFooter />
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Flame,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import type { LighterProduct, LighterReview } from "@/lib/lighter-types";
import { useLighter } from "./LighterProvider";
import LighterSubHeader from "./LighterSubHeader";
import LighterSubFooter from "./LighterSubFooter";
import { Reveal } from "./LighterMotion";

const CARE_ACCORDION = [
  {
    q: "Why does the lighter ship without fluid?",
    a: "For courier transit safety across Bangladesh, all refillable oil lighters ship dry and bench-inspected. Simply fill the bottom cotton core with standard Zippo or Ronson lighter fluid (never LPG gas) before first ignition.",
  },
  {
    q: "How does open-box Cash on Delivery work?",
    a: "When the Steadfast or Pathao rider arrives, you may open the outer shipping sleeve and inspect the engraved finish, lid hinge snap, and velvet presentation box before paying.",
  },
  {
    q: "Can I replace the flint and wick later?",
    a: "Yes. Every lighter in our archive uses universally available standard flints and braided cotton wicks. Replace the flint in under a minute by unscrewing the spring screw beneath the insert.",
  },
];

export default function LighterProductDetail({
  product,
  related,
  reviews,
}: {
  product: LighterProduct;
  related: LighterProduct[];
  reviews: LighterReview[];
}) {
  const { config, addToBag, orderNow } = useLighter();
  const accent = config.accentColor || "#A4004F";

  const gallery =
    product.gallery && product.gallery.length > 0 ? product.gallery : [product.imageUrl];
  const [activeImg, setActiveImg] = useState(gallery[0]);
  const [qty, setQty] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [zoomOrigin, setZoomOrigin] = useState("50% 50%");
  const [zooming, setZooming] = useState(false);

  const discountPct =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : 0;

  return (
    <div
      className="min-h-screen bg-[#FAF9F7] text-[#111011]"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <LighterSubHeader />

      <main className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-14">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#7A7175] font-semibold pb-8">
          <Link href="/lighter" className="inline-flex items-center gap-1.5 hover:text-[#111011] transition">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Collection</span>
          </Link>
          <span>/</span>
          <span>{product.category}</span>
          <span>/</span>
          <span className="text-[#111011] truncate max-w-[200px] sm:max-w-none">{product.sku}</span>
        </div>

        {/* Split Editorial PDP Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left: Interactive Inspection Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                setZoomOrigin(`${x}% ${y}%`);
              }}
              onMouseEnter={() => setZooming(true)}
              onMouseLeave={() => setZooming(false)}
              className="relative aspect-[3/4] sm:aspect-[4/4] w-full overflow-hidden bg-[#121011] border border-[#E4DDDF] cursor-zoom-in"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeImg}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-300"
                style={{
                  transformOrigin: zoomOrigin,
                  transform: zooming ? "scale(1.38)" : "scale(1)",
                }}
              />
              <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                {product.badge && (
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] bg-[#FAF9F7] text-[#111011]">
                    {product.badge}
                  </span>
                )}
                {discountPct > 0 && (
                  <span
                    className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white"
                    style={{ backgroundColor: accent }}
                  >
                    Save {discountPct}%
                  </span>
                )}
              </div>
              <span className="hidden sm:block absolute bottom-4 right-4 px-3 py-1 bg-black/65 backdrop-blur-xs text-[10px] uppercase tracking-[0.18em] text-white/85 font-semibold">
                Hover to Inspect Finish
              </span>
            </div>

            {gallery.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {gallery.map((url, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImg(url)}
                    className="aspect-[3/4] overflow-hidden border bg-[#141211] transition"
                    style={{
                      borderColor: activeImg === url ? accent : "#E4DDDF",
                      opacity: activeImg === url ? 1 : 0.6,
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Sticky Product Purchase Console */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-7 bg-[#FFFFFF] border border-[#E4DDDF] p-6 sm:p-9 shadow-[0_24px_60px_-34px_rgba(17,16,17,0.18)]">
              <div className="space-y-3 pb-6 border-b border-[#ECE5E8]">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] uppercase tracking-[0.28em] font-bold" style={{ color: accent }}>
                    {product.brand} · {product.category}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#111011]">
                    <Star className="w-3.5 h-3.5 fill-current" style={{ color: accent }} />
                    {product.rating.toFixed(1)} ({product.reviewCount})
                  </span>
                </div>

                <h1
                  className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.06] text-[#111011]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {product.name}
                </h1>

                <div className="flex items-baseline gap-3 pt-2">
                  <span
                    className="text-3xl font-bold tabular-nums tracking-tight"
                    style={{ color: accent, fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {product.price.toLocaleString()} Tk
                  </span>
                  {product.compareAtPrice && product.compareAtPrice > product.price && (
                    <span className="text-base text-[#9E9498] line-through tabular-nums">
                      {product.compareAtPrice.toLocaleString()} Tk
                    </span>
                  )}
                </div>

                <p className="text-[11px] text-[#6E6568] font-medium">
                  Order {config.bundleTiers.freeDeliveryMinQty}+ items for{" "}
                  <strong className="text-[#111011]">Free Delivery</strong> · Pay with bKash for{" "}
                  <strong style={{ color: accent }}>{config.bundleTiers.bkashDiscountPercent}% Extra Off</strong>
                </p>
              </div>

              <p className="text-[14px] text-[#4C4548] leading-[1.75]">{product.description}</p>

              {/* Quantity & CTA */}
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center border border-[#DCD3D7] bg-[#FAF9F7]">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="p-3 text-[#4C4548] hover:text-[#111011]"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-11 text-center text-sm font-bold tabular-nums">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(Math.max(1, product.stock), q + 1))}
                      className="p-3 text-[#4C4548] hover:text-[#111011]"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="text-xs text-[#6E6568]">
                    {product.stock > 0 ? (
                      <>
                        <strong className="text-[#111011]">{product.stock}</strong> ready to ship
                      </>
                    ) : (
                      <span className="text-red-600 font-bold">Out of Stock</span>
                    )}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    disabled={product.stock <= 0}
                    onClick={() => addToBag(product, qty)}
                    className="py-4 px-5 border-2 border-[#111011] text-[#111011] hover:bg-[#111011] hover:text-white text-[11px] font-bold uppercase tracking-[0.2em] transition disabled:opacity-40"
                  >
                    Add to Bag
                  </button>
                  <button
                    type="button"
                    disabled={product.stock <= 0}
                    onClick={() => orderNow(product, qty)}
                    className="ember-btn-sheen py-4 px-5 text-white text-[11px] font-bold uppercase tracking-[0.2em] transition hover:opacity-90 disabled:opacity-40"
                    style={{ backgroundColor: accent }}
                  >
                    Order Now (COD)
                  </button>
                </div>
              </div>

              {/* Specification Table */}
              <div className="border-t border-[#ECE5E8] pt-5 space-y-2.5">
                <p className="text-[10px] uppercase tracking-[0.24em] font-bold text-[#7A7175]">
                  Technical Specification
                </p>
                <div className="divide-y divide-[#F0E9EC] text-xs">
                  {[
                    { k: "Finish", v: product.finish },
                    { k: "Fuel Core", v: product.fuelType },
                    { k: "Dimensions", v: product.dimensions },
                    { k: "Weight", v: product.weight },
                    { k: "SKU", v: product.sku },
                  ].map((row) => (
                    <div key={row.k} className="py-2 flex items-center justify-between gap-4">
                      <span className="text-[#7A7175]">{row.k}</span>
                      <span className="font-bold text-[#111011] text-right tabular-nums">{row.v}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features List */}
              <ul className="space-y-2 pt-2 border-t border-[#ECE5E8]">
                {product.features.map((f, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-[#3D373A]">
                    <Check className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: accent }} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#ECE5E8] text-[11px] text-[#5B5256] font-semibold">
                <span className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 shrink-0" style={{ color: accent }} />
                  Open-Box Check
                </span>
                <span className="flex items-center gap-2">
                  <Truck className="w-4 h-4 shrink-0" style={{ color: accent }} />
                  64 Districts
                </span>
                <span className="flex items-center gap-2">
                  <Package className="w-4 h-4 shrink-0" style={{ color: accent }} />
                  Gift Box Included
                </span>
                <span className="flex items-center gap-2">
                  <Flame className="w-4 h-4 shrink-0" style={{ color: accent }} />
                  Ships Dry Safely
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Care & Shipping Accordion */}
        <section className="mt-20 border-t border-[#E4DDDF] pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.28em] font-bold" style={{ color: accent }}>
              Ownership Notes
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111011]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Refill, Care & Dispatch
            </h2>
            <Link
              href="/lighter/care-guide"
              className="inline-block text-xs font-bold uppercase tracking-[0.18em] ember-link-underline pt-2"
              style={{ color: accent }}
            >
              Read Full Care Guide →
            </Link>
          </div>
          <div className="lg:col-span-8 divide-y divide-[#E4DDDF] border-y border-[#E4DDDF] bg-[#FFFFFF]">
            {CARE_ACCORDION.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div key={idx} className="px-6">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span
                      className="text-base font-bold text-[#111011]"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                        open ? "rotate-180" : ""
                      }`}
                      style={{ color: accent }}
                    />
                  </button>
                  {open && (
                    <p className="pb-5 text-sm text-[#564F52] leading-relaxed">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Buyer Reviews */}
        {reviews.length > 0 && (
          <section className="mt-20 pt-14 border-t border-[#E4DDDF]">
            <h2
              className="text-3xl font-bold tracking-[-0.03em] text-[#111011] mb-8"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Verified Collector Notes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {reviews.slice(0, 4).map((r) => (
                <div key={r.id} className="p-6 bg-[#FFFFFF] border border-[#E4DDDF] space-y-4">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5"
                        style={{
                          color: i < r.rating ? accent : "#E0D7DB",
                          fill: i < r.rating ? accent : "transparent",
                        }}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-[#3D373A] leading-relaxed">&ldquo;{r.comment}&rdquo;</p>
                  <div className="pt-3 border-t border-[#EFE8EB]">
                    <p className="text-xs font-bold text-[#111011]">{r.name}</p>
                    <p className="text-[10px] text-[#7A7175]">
                      {r.city} · {r.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Lighters */}
        {related.length > 0 && (
          <section className="mt-20 pt-14 border-t border-[#E4DDDF]">
            <div className="flex items-end justify-between gap-4 mb-8">
              <h2
                className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111011]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                You May Also Collect
              </h2>
              <Link
                href="/lighter"
                className="text-[11px] font-bold uppercase tracking-[0.2em] ember-link-underline"
                style={{ color: accent }}
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {related.slice(0, 4).map((p, idx) => (
                <Reveal key={p.id} delay={idx * 70}>
                  <Link
                    href={`/lighter/products/${p.slug}`}
                    className="ember-product-card block bg-[#FFFFFF] border border-[#E6DFE2] hover:border-[#A4004F]/55"
                  >
                    <div className="aspect-[3/4] overflow-hidden bg-[#121011]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4 space-y-1.5">
                      <p className="text-[9px] uppercase tracking-[0.24em] font-bold" style={{ color: accent }}>
                        {p.brand}
                      </p>
                      <p
                        className="text-sm font-bold text-[#111011] line-clamp-1"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {p.name}
                      </p>
                      <p className="text-sm font-bold tabular-nums" style={{ color: accent }}>
                        {p.price.toLocaleString()} Tk
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </main>

      <LighterSubFooter />
    </div>
  );
}

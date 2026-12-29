"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useLighter } from "./LighterProvider";

export default function LighterSubFooter() {
  const { config } = useLighter();
  const accent = config.accentColor || "#A4004F";

  return (
    <footer className="bg-[#FFFFFF] border-t border-[#E4DDDF] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-20 pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-5">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 flex items-center justify-center border-2 text-lg font-bold"
              style={{
                borderColor: accent,
                color: accent,
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              {config.monogram || "E"}
            </div>
            <div className="leading-none">
              <span
                className="block text-xl tracking-[0.2em] font-bold uppercase text-[#111011]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {config.brandName}
              </span>
              <span className="block text-[9px] tracking-[0.26em] uppercase text-[#7A7175] mt-1 font-semibold">
                {config.brandSubtitle}
              </span>
            </div>
          </div>
          <p className="text-xs text-[#5B5256] leading-[1.8] max-w-sm">{config.footerStory}</p>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#111011] font-bold ember-link-underline pt-1"
          >
            <span>Part of Elyqor Studio</span>
            <ArrowUpRight className="w-3.5 h-3.5" style={{ color: accent }} />
          </Link>
        </div>

        <div className="lg:col-span-3 space-y-4">
          <h3 className="text-[11px] uppercase tracking-[0.26em] font-bold" style={{ color: accent }}>
            Explore House
          </h3>
          <ul className="space-y-2.5 text-xs text-[#524A4D] font-medium">
            <li>
              <Link href="/lighter" className="hover:text-[#111011] transition">
                Full Collection
              </Link>
            </li>
            <li>
              <Link href="/lighter/gift-sets" className="hover:text-[#111011] transition">
                Collector Gift Sets
              </Link>
            </li>
            <li>
              <Link href="/lighter/care-guide" className="hover:text-[#111011] transition">
                Care & Refill Journal
              </Link>
            </li>
            <li>
              <Link href="/lighter/track" className="hover:text-[#111011] transition">
                Order Tracking
              </Link>
            </li>
            <li>
              <Link href="/returns" className="hover:text-[#111011] transition">
                Return & Refund Policy
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-[11px] uppercase tracking-[0.26em] font-bold" style={{ color: accent }}>
            Contact & Dispatch
          </h3>
          <div className="space-y-3 text-xs text-[#524A4D]">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: accent }} />
              <span>{config.contact.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 shrink-0" style={{ color: accent }} />
              <a href={`tel:${config.contact.hotline}`} className="hover:text-[#111011] tabular-nums font-semibold">
                {config.contact.hotline}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 shrink-0" style={{ color: accent }} />
              <a href={`mailto:${config.contact.email}`} className="hover:text-[#111011]">
                {config.contact.email}
              </a>
            </div>
            {config.contact.tradeLicense && (
              <p className="text-[11px] text-[#7A7175] pt-1 font-mono">
                Trade License: {config.contact.tradeLicense}
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {["Cash on Delivery", "bKash", "Steadfast", "Pathao"].map((badge) => (
              <span
                key={badge}
                className="px-3 py-1 bg-[#FAF9F7] border border-[#DFD7DA] text-[10px] tracking-[0.12em] uppercase text-[#4E4649] font-bold"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 select-none overflow-hidden pt-4">
        <p
          className="text-[19vw] sm:text-[15vw] lg:text-[175px] font-bold uppercase leading-[0.82] tracking-[-0.055em] text-[#111011]/[0.045] text-center"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          aria-hidden="true"
        >
          {config.brandName}
        </p>
      </div>

      <div className="border-t border-[#E8E0E4] bg-[#FAF9F7]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#6E6568] font-medium">
          <p>
            © {new Date().getFullYear()} {config.brandName} ({config.brandSubtitle}). All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={`https://wa.me/${config.contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#A4004F] font-bold transition"
            >
              WhatsApp Support
            </a>
            <Link href="/admin/lighter" className="hover:text-[#A4004F] font-bold transition">
              Store Console
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

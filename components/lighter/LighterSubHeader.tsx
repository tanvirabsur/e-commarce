"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X } from "lucide-react";
import { ScrollProgressBar, useScrollY } from "./LighterMotion";
import { useLighter } from "./LighterProvider";

const NAV_LINKS = [
  { href: "/lighter", label: "Collection" },
  { href: "/lighter/gift-sets", label: "Gift Sets" },
  { href: "/lighter/care-guide", label: "Care Guide" },
  { href: "/lighter/track", label: "Track Order" },
];

export default function LighterSubHeader() {
  const { config, bagCount, openCart } = useLighter();
  const pathname = usePathname();
  const scrollY = useScrollY();
  const isScrolled = scrollY > 40;
  const [mobileOpen, setMobileOpen] = useState(false);

  const accent = config.accentColor || "#A4004F";

  return (
    <>
      <ScrollProgressBar color={accent} />

      {config.announcementEnabled && config.announcementText && (
        <div
          className="relative z-40 w-full py-2.5 overflow-hidden text-[10px] sm:text-[11px] tracking-[0.16em] uppercase font-semibold"
          style={{ backgroundColor: "#111011", color: "#F6F2F4" }}
        >
          <div className="flex md:hidden ember-announce-track">
            {[0, 1].map((dup) => (
              <span key={dup} className="flex items-center whitespace-nowrap pr-10">
                <span className="mr-2.5 text-[#FF7AB5]">◆</span>
                {config.announcementText}
              </span>
            ))}
          </div>
          <div className="hidden md:block px-4 text-center">
            <span className="mr-2 text-[#FF7AB5]">◆</span>
            {config.announcementText}
          </div>
        </div>
      )}

      <header
        className={`sticky top-0 z-40 transition-all duration-500 ember-ease ${
          isScrolled
            ? "bg-[#FFFFFF]/95 backdrop-blur-xl border-b border-[#E6DFE2] shadow-[0_10px_35px_-22px_rgba(17,16,17,0.28)]"
            : "bg-[#FAF9F7]/92 backdrop-blur-md border-b border-[#E8E2DC]"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 h-16 sm:h-[76px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-1.5 text-[#221F21]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link href="/lighter" className="flex items-center gap-3 group">
              <div
                className="w-9 h-9 flex items-center justify-center border-2 text-base font-bold transition duration-300 group-hover:bg-[#A4004F] group-hover:text-white"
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
                  className="block text-lg sm:text-xl tracking-[0.18em] font-bold uppercase text-[#111011]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {config.brandName}
                </span>
                <span className="block text-[9px] tracking-[0.26em] uppercase text-[#7A7175] mt-1 font-medium">
                  {config.brandSubtitle}
                </span>
              </div>
            </Link>
          </div>

          <nav className="hidden lg:flex items-center gap-9 text-[11px] uppercase tracking-[0.2em] font-semibold">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/lighter"
                  ? pathname === "/lighter" || pathname.startsWith("/lighter/products")
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="ember-link-underline transition"
                  style={{ color: active ? accent : "#4C4548" }}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={openCart}
            className="ember-btn-sheen flex items-center gap-2.5 py-2.5 px-4 bg-[#111011] hover:bg-[#A4004F] transition-colors duration-300 text-[11px] uppercase tracking-[0.18em] text-white font-bold"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Bag</span>
            <span className="min-w-[18px] h-[18px] px-1 flex items-center justify-center text-[10px] font-bold tabular-nums bg-white text-[#111011]">
              {bagCount}
            </span>
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-[#111011]/55 backdrop-blur-xs" onClick={() => setMobileOpen(false)} />
          <div className="relative z-10 w-80 max-w-[85vw] bg-[#FAF9F7] border-r border-[#E4DDD0] h-full p-7 flex flex-col justify-between">
            <div className="space-y-8">
              <div className="flex items-center justify-between pb-4 border-b border-[#E4DDD0]">
                <span
                  className="text-xl tracking-[0.18em] uppercase font-bold"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: accent }}
                >
                  {config.brandName}
                </span>
                <button type="button" onClick={() => setMobileOpen(false)} className="p-1 text-[#6F6669]">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex flex-col gap-5 text-sm uppercase tracking-[0.18em] text-[#1D1A1C] font-bold">
                {NAV_LINKS.map((link) => (
                  <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="pt-4 border-t border-[#E4DDD0] space-y-2 text-xs text-[#6F6669]">
              <Link href="/" className="block hover:text-[#111011] font-semibold">
                ← Back to Elyqor Studio
              </Link>
              <p className="font-mono">{config.contact.hotline}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

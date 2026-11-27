"use client";

import { ArrowRight } from "lucide-react";

export default function PromoSaleBanner() {
  return (
    <section id="promo-sale" className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-8 w-full font-sans">
      <div className="bg-[#0F2F2A] rounded-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between text-white shadow-xl min-h-[220px]">
        {/* Left Model Photo */}
        <div className="w-full md:w-1/4 h-48 md:h-64 relative overflow-hidden shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80"
            alt="End of Season Sale"
            className="w-full h-full object-cover object-top opacity-90"
          />
        </div>

        {/* Center Callout */}
        <div className="py-8 px-6 text-center z-10">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 block mb-2">
            LAST CHANCE
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight uppercase">
            END OF SEASON SALE<br className="hidden sm:inline" /> UP TO 50% OFF
          </h2>
          <div className="mt-5">
            <a
              href="#new-collection"
              className="inline-flex items-center gap-2 bg-white hover:bg-emerald-400 hover:text-black text-[#0F2F2A] text-xs font-bold px-7 py-3 rounded-md transition shadow-md btn-press-effect tracking-wider uppercase"
            >
              <span>SHOP SALE NOW</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Right Model Photo */}
        <div className="w-full md:w-1/4 h-48 md:h-64 relative overflow-hidden shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80"
            alt="Backpack Style"
            className="w-full h-full object-cover object-center opacity-90"
          />
        </div>
      </div>
    </section>
  );
}

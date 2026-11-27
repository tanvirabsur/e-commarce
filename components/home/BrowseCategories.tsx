"use client";

import Link from "next/link";

interface BrowseCategoriesProps {
  genderFilter: "men" | "woman";
  setGenderFilter: (filter: "men" | "woman") => void;
}

export default function BrowseCategories({
  genderFilter,
  setGenderFilter,
}: BrowseCategoriesProps) {
  return (
    <section className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-8 w-full font-sans">
      {/* Section Heading & Gender Toggle */}
      <div className="flex items-center justify-between mb-6 pb-2">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F2F2A] uppercase">
          BROWSE CATEGORIES
        </h2>

        <div className="flex items-center border border-slate-300 rounded-md p-0.5 text-xs">
          <button
            onClick={() => setGenderFilter("men")}
            className={`px-3 py-1 rounded-sm font-semibold transition ${genderFilter === "men" ? "bg-[#0F2F2A] text-white" : "text-slate-600 hover:text-black"}`}
          >
            MEN
          </button>
          <button
            onClick={() => setGenderFilter("woman")}
            className={`px-3 py-1 rounded-sm font-semibold transition ${genderFilter === "woman" ? "bg-[#0F2F2A] text-white" : "text-slate-600 hover:text-black"}`}
          >
            WOMAN
          </button>
        </div>
      </div>

      {/* 4 Category Cards in Row */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Category 1: Shoes */}
        <Link
          href="/products/casual-retro-runner-sneakers"
          className="bg-[#F2F3F5] hover:bg-[#EBEEF0] rounded-lg p-5 flex flex-col justify-between items-center h-64 relative group transition shadow-2xs"
        >
          <div className="w-full h-44 flex items-center justify-center overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=500&q=80" 
              alt="Shoes Category" 
              className="w-40 h-40 object-contain group-hover:scale-105 transition duration-300"
            />
          </div>
          <div className="w-full flex justify-start">
            <span className="bg-white/90 backdrop-blur-xs text-[#0F2F2A] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-md shadow-2xs border border-slate-200/60">
              SHOES
            </span>
          </div>
        </Link>

        {/* Category 2: Bags */}
        <Link
          href="/products/urban-waterproof-commuter-travel-backpack"
          className="bg-[#F2F3F5] hover:bg-[#EBEEF0] rounded-lg p-5 flex flex-col justify-between items-center h-64 relative group transition shadow-2xs"
        >
          <div className="w-full h-44 flex items-center justify-center overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=500&q=80" 
              alt="Bags Category" 
              className="w-40 h-40 object-contain group-hover:scale-105 transition duration-300"
            />
          </div>
          <div className="w-full flex justify-start">
            <span className="bg-white/90 backdrop-blur-xs text-[#0F2F2A] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-md shadow-2xs border border-slate-200/60">
              BAGS
            </span>
          </div>
        </Link>

        {/* Category 3: Tote Bags */}
        <Link
          href="/products/artisan-cyan-canvas-shopper-tote"
          className="bg-[#F2F3F5] hover:bg-[#EBEEF0] rounded-lg p-5 flex flex-col justify-between items-center h-64 relative group transition shadow-2xs"
        >
          <div className="w-full h-44 flex items-center justify-center overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=500&q=80" 
              alt="Tote Bags Category" 
              className="w-40 h-40 object-contain group-hover:scale-105 transition duration-300"
            />
          </div>
          <div className="w-full flex justify-start">
            <span className="bg-white/90 backdrop-blur-xs text-[#0F2F2A] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-md shadow-2xs border border-slate-200/60">
              BAGS
            </span>
          </div>
        </Link>

        {/* Category 4: T-Shirt */}
        <Link
          href="/products/minimalist-matte-black-crewneck-tee"
          className="bg-[#F2F3F5] hover:bg-[#EBEEF0] rounded-lg p-5 flex flex-col justify-between items-center h-64 relative group transition shadow-2xs"
        >
          <div className="w-full h-44 flex items-center justify-center overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=500&q=80" 
              alt="T-Shirt Category" 
              className="w-40 h-40 object-cover rounded-md group-hover:scale-105 transition duration-300"
            />
          </div>
          <div className="w-full flex justify-start">
            <span className="bg-white/90 backdrop-blur-xs text-[#0F2F2A] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-md shadow-2xs border border-slate-200/60">
              T-SHIRT
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}

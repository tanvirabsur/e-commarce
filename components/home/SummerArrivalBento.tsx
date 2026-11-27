"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function SummerArrivalBento() {
  return (
    <section id="summer-arrival" className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-10 pb-10 w-full font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Main Top-Left Hero Card (8 Cols / 2-Row Height) */}
        <div className="lg:col-span-8 bg-[#C6D8D5] rounded-xl p-6 sm:p-10 relative overflow-hidden flex flex-col justify-between min-h-[460px] sm:min-h-[500px] shadow-2xs group">
          {/* Top Bar inside Card */}
          <div className="relative z-10 flex items-start justify-between gap-4">
            <div className="max-w-md">
              <h2 className="text-3xl sm:text-5xl lg:text-5xl font-normal text-[#0F2F2A] tracking-tight leading-[1.1] font-serif sm:font-sans">
                Summer<br />Arrival of<br />Outfit
              </h2>
              <p className="mt-4 text-xs sm:text-sm text-slate-700 font-normal leading-relaxed max-w-xs">
                Discover quality fashion that reflects your personality. Made with fine fabrics and timeless craft.
              </p>
              
              <div className="mt-6">
                <a
                  href="#new-collection"
                  className="inline-flex items-center gap-2 bg-[#0F2F2A] hover:bg-[#1B4332] text-white text-xs font-bold px-6 py-3 rounded-md transition shadow-sm btn-press-effect tracking-wider"
                >
                  <span>EXPLORE PRODUCT</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* 50% OFF Callout */}
            <div className="text-right shrink-0">
              <div className="text-3xl sm:text-5xl font-normal tracking-tight text-[#0F2F2A]/90 font-sans">
                50% <span className="text-xs sm:text-sm uppercase tracking-widest font-bold block text-slate-700">OFF</span>
              </div>
            </div>
          </div>

          {/* Models Photography Cutout / Frame */}
          <div className="absolute right-0 bottom-0 w-3/5 sm:w-1/2 h-4/5 pointer-events-none select-none flex items-end justify-end">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80"
              alt="Summer Arrival of Outfit Models"
              className="w-full h-full object-cover object-top opacity-95 group-hover:scale-[1.02] transition-transform duration-500 rounded-tl-xl"
            />
          </div>
        </div>

        {/* Top-Right Tall Card (4 Cols) */}
        <div className="lg:col-span-4 bg-[#E8E3DC] rounded-xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between min-h-[460px] sm:min-h-[500px] shadow-2xs group">
          <div className="flex items-start justify-between z-10">
            <h2 className="text-2xl font-normal tracking-tight text-[#0F2F2A] font-serif sm:font-sans">
              Fashion &<br />Style
            </h2>
            <Link 
              href="/products/pure-silk-organza-tiered-camisole-top"
              className="w-8 h-8 rounded-md bg-white/80 hover:bg-white flex items-center justify-center text-[#0F2F2A] transition shadow-xs"
              aria-label="View Fashion & Style"
            >
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Model Seated on Cushions */}
          <div className="w-full h-72 sm:h-80 relative mt-4 overflow-hidden rounded-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80"
              alt="Fashion & Style Model"
              className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
            />
          </div>
        </div>

        {/* Bottom-Left Card: Trendy Sunglass (6 Cols) */}
        <div className="lg:col-span-6 bg-[#D7DED9] rounded-xl p-6 sm:p-7 relative overflow-hidden flex items-center justify-between min-h-[160px] shadow-2xs group">
          <div className="z-10 max-w-[200px]">
            <h3 className="text-lg sm:text-xl font-normal tracking-tight text-[#0F2F2A] font-serif sm:font-sans">
              Trendy<br />Sunglass
            </h3>
            <Link
              href="/products/polarized-classic-tortoise-sunglasses-uv400"
              className="mt-4 inline-flex items-center justify-center w-8 h-8 rounded-md bg-white/80 hover:bg-white text-[#0F2F2A] transition shadow-xs"
              aria-label="View Trendy Sunglasses"
            >
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Sunglasses Image Cutout */}
          <div className="w-56 h-36 relative shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"
              alt="Trendy Sunglasses"
              className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Bottom-Right Card: Popular Shoes (6 Cols) */}
        <div className="lg:col-span-6 bg-[#EFE3D5] rounded-xl p-6 sm:p-7 relative overflow-hidden flex items-center justify-between min-h-[160px] shadow-2xs group">
          <div className="z-10 max-w-[200px]">
            <h3 className="text-lg sm:text-xl font-normal tracking-tight text-[#0F2F2A] font-serif sm:font-sans">
              Popular<br />Shoes
            </h3>
            <Link
              href="/products/casual-retro-runner-sneakers"
              className="mt-4 inline-flex items-center justify-center w-8 h-8 rounded-md bg-white/80 hover:bg-white text-[#0F2F2A] transition shadow-xs"
              aria-label="View Popular Shoes"
            >
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Sneaker Image Cutout */}
          <div className="w-56 h-36 relative shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
              alt="Popular Retro Shoes"
              className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

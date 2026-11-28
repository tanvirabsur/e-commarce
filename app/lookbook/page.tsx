"use client";

import Link from "next/link";
import { ArrowRight, ShoppingBag, Sparkles } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function LookbookPage() {
  const editorialStories = [
    {
      id: "story-01",
      season: "Series 01 • Summer 2026",
      title: "The Rajshahi Silk & Heritage Edit",
      description: "Delicate mulberry raw silk handwoven on traditional pit looms in Rajshahi. Draped with effortless fluidity for modern living.",
      imageMain: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80",
      imageSecondary: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
      products: [
        {
          name: "Pure Mulberry Rajshahi Silk Saree",
          price: "৳ 6,800",
          slug: "pure-mulberry-rajshahi-silk-saree-crimson",
          artisan: "Aarohi Heritage Silks",
        },
      ],
    },
    {
      id: "story-02",
      season: "Series 02 • Tailored Utility",
      title: "Earth Tones & Relaxed Organic Knits",
      description: "Breathable combed organic cotton polo shirts and relaxed silhouettes tailored for Dhaka’s tropical warmth.",
      imageMain: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=1200&q=80",
      imageSecondary: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      products: [
        {
          name: "Textured Knit Earth-Tone Polo Shirt",
          price: "৳ 1,850",
          slug: "textured-knit-earth-tone-polo-shirt",
          artisan: "Elyqor Atelier",
        },
        {
          name: "Casual Retro Runner Sneakers",
          price: "৳ 2,450",
          slug: "casual-retro-runner-sneakers",
          artisan: "Apex Gadgets Lab",
        },
      ],
    },
    {
      id: "story-03",
      season: "Series 03 • Daily Companions",
      title: "Artisan Duck Canvas & Leather",
      description: "Constructed with heavyweight 16oz cotton canvas and vegetable-tanned leather straps made to age beautifully over decades.",
      imageMain: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80",
      imageSecondary: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
      products: [
        {
          name: "Artisan Cyan Canvas Shopper Tote",
          price: "৳ 1,650",
          slug: "artisan-cyan-canvas-shopper-tote",
          artisan: "Elyqor Atelier",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFCF9] text-[#0F2F2A] flex flex-col font-sans selection:bg-[#2F6F4E] selection:text-white antialiased">
      <Navbar />

      <main className="flex-1 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-10 sm:py-16 space-y-16">
        {/* Editorial Header */}
        <div className="space-y-4 max-w-3xl border-b border-[#E0E8E1] pb-8">
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-[#0F2F2A] uppercase font-serif sm:font-sans">
            Editorial Lookbook
          </h1>
          <p className="text-xs sm:text-base text-[#556961] leading-relaxed">
            A seasonal visual dialogue between Bengal’s millennia of handloom craft and contemporary relaxed tailoring. Designed for life in motion.
          </p>
        </div>

        {/* Stories Flow */}
        <div className="space-y-24">
          {editorialStories.map((story, idx) => (
            <article key={story.id} className="space-y-8">
              {/* Story Intro */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#E0E8E1]">
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-[#2F6F4E] block">
                    {story.season}
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F2F2A] tracking-tight font-serif sm:font-sans mt-1">
                    {story.title}
                  </h2>
                </div>
                <p className="text-xs text-[#556961] max-w-md leading-relaxed">
                  {story.description}
                </p>
              </div>

              {/* Story Visual Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Main Large Visual (8 cols) */}
                <div className="lg:col-span-8 h-[440px] sm:h-[560px] rounded-xs overflow-hidden bg-gray-100 relative group">
                  <img
                    src={story.imageMain}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Secondary Visual & Shop the Look Card (4 cols) */}
                <div className="lg:col-span-4 flex flex-col justify-between gap-6">
                  <div className="h-64 sm:h-72 rounded-xs overflow-hidden bg-gray-100">
                    <img
                      src={story.imageSecondary}
                      alt={story.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  {/* Featured In This Look Card */}
                  <div className="bg-white border border-[#E3EAE4] p-5 rounded-xs space-y-4 shadow-2xs">
                    <p className="text-[10px] uppercase font-bold tracking-wider text-gray-400">
                      Featured in this Look
                    </p>

                    <div className="space-y-3">
                      {story.products.map((item, pIdx) => (
                        <div key={pIdx} className="flex items-center justify-between gap-3 text-xs border-b border-[#F0F4F0] pb-2 last:border-0 last:pb-0">
                          <div>
                            <Link href={`/products/${item.slug}`} className="font-bold text-[#0F2F2A] hover:text-[#2F6F4E] block">
                              {item.name}
                            </Link>
                            <span className="text-[10px] text-gray-500">{item.artisan}</span>
                          </div>
                          <span className="font-extrabold text-[#0F2F2A] shrink-0 font-serif sm:font-sans">{item.price}</span>
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/shop"
                      className="w-full py-2.5 px-4 bg-[#0F2F2A] hover:bg-[#2F6F4E] text-white text-xs font-bold uppercase tracking-wider rounded-xs flex items-center justify-center gap-2 transition"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Shop the Collection</span>
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

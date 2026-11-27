"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  HelpCircle, 
  Search, 
  ChevronDown, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Store,
  Phone
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function FAQPage() {
  const [activeTab, setActiveTab] = useState<"all" | "cod" | "shipping" | "returns" | "merchants">("all");
  const [openItem, setOpenItem] = useState<number | null>(0);
  const [searchKw, setSearchKw] = useState("");

  const faqs = [
    {
      category: "cod",
      q: "How does Doorstep Inspection with Cash on Delivery (COD) work?",
      a: "When your rider delivers the package, you have the contractual right under Elyqor policy to open the outer box and inspect the item's color, size, and condition before handing over the cash payment. If anything is incorrect, you can reject the parcel on the spot with zero payment or penalty."
    },
    {
      category: "shipping",
      q: "What are your delivery timelines across Bangladesh?",
      a: "Orders inside Dhaka metropolitan area are delivered within 24 to 48 hours. Orders across Chittagong, Sylhet, Rajshahi, Khulna, and all other 64 districts arrive within 48 to 72 hours via Steadfast Express and Paperfly logistics."
    },
    {
      category: "shipping",
      q: "Is delivery free on my order?",
      a: "Yes! All orders over ৳ 3,000 qualify for complimentary free express shipping anywhere in Bangladesh. For orders under ৳ 3,000, a flat standard courier fee of ৳ 70 for Dhaka and ৳ 120 for outside Dhaka applies."
    },
    {
      category: "returns",
      q: "What is Elyqor's 7-Day Doorstep Replacement Guarantee?",
      a: "If an item arrives damaged, defective, or in the wrong size, contact our Concierge within 7 days of delivery. We will arrange a courier to pick up the item from your doorstep and immediately dispatch a brand-new replacement or process a full refund."
    },
    {
      category: "merchants",
      q: "How do you verify sellers on Elyqor?",
      a: "Every merchant must provide a registered Trade License, National ID (NID), physical workshop address, and sample inventory for lab and craftsmanship inspection before they can publish products on our platform."
    },
    {
      category: "merchants",
      q: "I am an artisan or brand owner. How do I start selling?",
      a: "You can apply through our Merchant Hub at /seller or click 'Register as Merchant' on our registration page. Our Dhaka onboarding desk verifies applications within 24 hours."
    }
  ];

  const filteredFaqs = faqs.filter(f => {
    const matchesTab = activeTab === "all" || f.category === activeTab;
    const matchesSearch = !searchKw || f.q.toLowerCase().includes(searchKw.toLowerCase()) || f.a.toLowerCase().includes(searchKw.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#FAFCF9] text-[#0F2F2A] flex flex-col font-sans selection:bg-[#2F6F4E] selection:text-white antialiased">
      <Navbar />

      <main className="flex-1 w-full">
        {/* Hero Section with Ambient Background */}
        <div className="relative bg-black text-white py-14 sm:py-20 overflow-hidden">
          <div className="absolute inset-0 z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85"
              alt="Concierge Desk"
              className="w-full h-full object-cover filter brightness-[0.35] contrast-[1.10]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/75" />
          </div>

          <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 relative z-10 space-y-4">
            <span className="text-xs uppercase tracking-widest text-emerald-400 font-bold block">
              Elyqor Knowledge Base
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight uppercase font-serif sm:font-sans">
              Help Center & FAQs
            </h1>
            <p className="text-xs sm:text-base text-white/80 max-w-xl leading-relaxed">
              Clear answers on nationwide delivery, Cash on Delivery unboxing inspection, returns, and artisan verification.
            </p>

            {/* Quick Search */}
            <div className="max-w-xl pt-2">
              <div className="bg-black/60 backdrop-blur-xl border border-white/25 rounded-xs p-1.5 flex items-center justify-between transition shadow-xl">
                <div className="flex items-center gap-2 pl-3 flex-1">
                  <Search className="w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchKw}
                    onChange={(e) => setSearchKw(e.target.value)}
                    placeholder="Search questions (e.g. inspection, delivery, return)..."
                    className="bg-transparent text-xs text-white placeholder:text-slate-400 py-1.5 focus:outline-none flex-1"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Tabs & Accordion */}
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-12">
          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none text-xs font-semibold uppercase tracking-wider">
            {[
              { id: "all", label: "All Questions" },
              { id: "cod", label: "Cash on Delivery & Inspection" },
              { id: "shipping", label: "Shipping & Timelines" },
              { id: "returns", label: "Returns & Warranty" },
              { id: "merchants", label: "Artisan & Seller Hub" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xs transition whitespace-nowrap ${
                  activeTab === tab.id 
                    ? "bg-[#0F2F2A] text-white font-bold shadow-xs" 
                    : "bg-white text-slate-600 border border-slate-200 hover:text-black"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* FAQ Accordion List */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xs divide-y divide-slate-200 p-6 sm:p-8 shadow-2xs">
              {filteredFaqs.length === 0 ? (
                <div className="py-12 text-center text-slate-400 text-xs">
                  No questions matched your search query. Try another term or contact concierge.
                </div>
              ) : (
                filteredFaqs.map((item, idx) => (
                  <div key={idx} className="py-4 first:pt-0 last:pb-0">
                    <button
                      onClick={() => setOpenItem(openItem === idx ? null : idx)}
                      className="w-full flex items-center justify-between text-left font-bold text-sm text-[#0F2F2A] hover:text-[#2F6F4E] transition gap-4"
                    >
                      <span>{item.q}</span>
                      <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${openItem === idx ? "rotate-180" : ""}`} />
                    </button>
                    {openItem === idx && (
                      <p className="mt-3 text-xs text-slate-600 leading-relaxed font-normal animate-fade-in">
                        {item.a}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Helpline Aside Card */}
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-[#0F2F2A] text-white p-6 rounded-xs shadow-2xs space-y-4 text-xs">
                <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 block">
                  Concierge Support
                </span>
                <h3 className="text-lg font-bold font-serif sm:font-sans">
                  Still have a question?
                </h3>
                <p className="text-white/80 leading-relaxed">
                  Our Dhaka customer care desk is open 7 days a week from 9:00 AM to 10:00 PM.
                </p>
                <div className="pt-2 border-t border-white/15 space-y-2">
                  <p className="font-bold text-white text-sm">+880 9612-000000</p>
                  <p className="text-slate-300">support@elyqor.com</p>
                </div>
                <Link
                  href="/contact"
                  className="w-full py-2.5 rounded-xs bg-white hover:bg-emerald-400 hover:text-black text-[#0F2F2A] font-bold text-xs uppercase tracking-wider transition text-center block mt-2"
                >
                  Contact Concierge Desk
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

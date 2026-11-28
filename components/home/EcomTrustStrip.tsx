"use client";

import { ShieldCheck, Truck, RefreshCw, BadgePercent } from "lucide-react";

export default function EcomTrustStrip() {
  const guarantees = [
    {
      icon: ShieldCheck,
      title: "Doorstep Open-Box Inspection",
      description: "Open and examine your product before paying cash to the courier.",
      badge: "Zero Risk",
    },
    {
      icon: Truck,
      title: "Nationwide Cash on Delivery",
      description: "Fast 48-72h door delivery across Dhaka, Chittagong, and all 64 districts.",
      badge: "Steadfast Express",
    },
    {
      icon: RefreshCw,
      title: "7-Day Hassle-Free Exchange",
      description: "Wrong size or fit? We pickup directly from your door with zero hassle.",
      badge: "Easy Return",
    },
    {
      icon: BadgePercent,
      title: "Direct Verified Merchant Pricing",
      description: "100% authentic local brands and weavers with no middleman markup.",
      badge: "Best Value",
    },
  ];

  return (
    <section className="w-full bg-[#F5F8F5] border-y border-[#E2EBE5] py-7 sm:py-8 font-sans">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {guarantees.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="flex items-start gap-4 p-4 rounded-sm bg-white border border-[#E5EBE6] shadow-xs hover:border-[#2F6F4E]/30 hover:shadow-sm transition group"
              >
                <div className="w-11 h-11 rounded-sm bg-[#2F6F4E]/10 text-[#2F6F4E] flex items-center justify-center shrink-0 group-hover:bg-[#2F6F4E] group-hover:text-white transition duration-200">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-xs sm:text-sm text-[#0F2F2A] tracking-tight">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[11px] text-[#556961] leading-relaxed">
                    {item.description}
                  </p>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#2F6F4E] pt-0.5">
                    {item.badge}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

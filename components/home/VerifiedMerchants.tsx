"use client";

import Link from "next/link";
import { ShieldCheck, ChevronRight } from "lucide-react";
import { Store } from "@/lib/types";

interface VerifiedMerchantsProps {
  stores: Store[];
}

export default function VerifiedMerchants({ stores }: VerifiedMerchantsProps) {
  return (
    <section className="bg-[#FAFCF9] border-t border-slate-200 py-10 font-sans">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold text-[#2F6F4E] uppercase tracking-wider">
              Direct Merchant Hub
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F2F2A] mt-0.5">
              Verified Artisan & Tech Stores
            </h2>
          </div>

          <Link
            href="/seller"
            className="text-xs font-bold text-[#2F6F4E] hover:underline flex items-center gap-1"
          >
            <span>Become a Merchant</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {stores.map((store) => (
            <div 
              key={store.id}
              className="bg-white border border-slate-200 rounded-lg p-5 shadow-2xs flex flex-col justify-between hover:border-[#2F6F4E]/40 transition"
            >
              <div>
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={store.logo}
                    alt={store.name}
                    className="w-12 h-12 rounded-md object-cover border border-slate-200 bg-slate-50"
                  />
                  <div>
                    <h3 className="font-bold text-[#0F2F2A] text-sm flex items-center gap-1.5">
                      <Link href={`/stores/${store.slug}`} className="hover:text-[#2F6F4E]">
                        {store.name}
                      </Link>
                      <ShieldCheck className="w-4 h-4 text-[#2F6F4E]" />
                    </h3>
                    <p className="text-[11px] text-slate-500">{store.district}, Bangladesh</p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 mt-3 line-clamp-2 leading-relaxed">
                  {store.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-500">{store.totalSales}+ Delivered</span>
                <Link
                  href={`/stores/${store.slug}`}
                  className="text-xs font-bold text-[#0F2F2A] hover:text-[#2F6F4E] flex items-center gap-1"
                >
                  <span>Visit Store</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

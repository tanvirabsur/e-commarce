"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShieldCheck, Star, MapPin, Package, ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { MOCK_STORES } from "@/lib/mock-data";
import { storesApi } from "@/lib/api-client";

export default function StoresDirectoryPage() {
  const [selectedDistrict, setSelectedDistrict] = useState<string>("all");
  const [searchKeyword, setSearchKeyword] = useState<string>("");
  const [stores, setStores] = useState<any[]>(MOCK_STORES);

  useEffect(() => {
    let active = true;
    storesApi
      .getAll()
      .then((res) => {
        if (active && res.success && res.data?.stores && res.data.stores.length > 0) {
          setStores(res.data.stores);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const districts = ["all", "Dhaka", "Chittagong"];

  const filteredStores = stores.filter((store) => {
    const matchDistrict = selectedDistrict === "all" || store.district.toLowerCase() === selectedDistrict.toLowerCase();
    const matchSearch =
      !searchKeyword.trim() ||
      store.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      store.description.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      store.district.toLowerCase().includes(searchKeyword.toLowerCase());
    return matchDistrict && matchSearch;
  });

  return (
    <div className="min-h-screen bg-[#FAFCF9] text-[#0F2F2A] flex flex-col font-sans selection:bg-[#2F6F4E] selection:text-white antialiased">
      <Navbar />

      <main className="flex-1 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-10 sm:py-16 space-y-12">
        {/* Editorial Directory Header */}
        <div className="space-y-4 border-b border-[#E0E8E1] pb-8">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0F2F2A] uppercase font-serif sm:font-sans">
            Verified Merchant Directory
          </h1>
          <p className="text-xs sm:text-base text-[#556961] max-w-2xl leading-relaxed">
            Every store on Elyqor is physically vetted, business-verified, and bound by our strict doorstep open-box inspection policy. Direct from trusted Bangladeshi creators to your home.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-[#2F6F4E] font-medium">
            <span>✓ 100% Legally Verified Trade Licenses</span>
            <span>✓ Direct Artisan Payouts</span>
            <span>✓ Doorstep Inspection Guaranteed</span>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#556961]">Filter by District:</span>
            <div className="flex items-center gap-1.5">
              {districts.map((d) => (
                <button
                  key={d}
                  onClick={() => setSelectedDistrict(d)}
                  className={`px-3 py-1.5 rounded-xs text-xs font-semibold transition ${
                    selectedDistrict === d
                      ? "bg-[#0F2F2A] text-white"
                      : "bg-white border border-[#E0E8E1] text-[#556961] hover:text-[#0F2F2A]"
                  }`}
                >
                  {d === "all" ? "All Locations" : d}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-gray-500">
            Showing <span className="font-bold text-[#0F2F2A]">{filteredStores.length}</span> certified merchant storefronts
          </p>
        </div>

        {/* Stores Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredStores.map((store) => (
            <div
              key={store.id}
              className="group bg-white border border-[#E3EAE4] hover:border-[#2F6F4E]/40 rounded-xs overflow-hidden shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Store Cover Image */}
                <div className="h-44 w-full relative overflow-hidden bg-gray-100">
                  <img
                    src={store.coverImage}
                    alt={store.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                  {/* Rating Tag */}
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-xs flex items-center gap-1 text-xs font-bold text-[#0F2F2A] shadow-xs">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                    <span>{store.rating.toFixed(1)}</span>
                  </div>
                </div>

                {/* Store Profile & Info */}
                <div className="p-5 sm:p-6 space-y-4">
                  {/* Avatar and Name */}
                  <div className="flex items-start gap-3.5 -mt-12 relative z-10">
                    <div className="w-16 h-16 rounded-xs border-2 border-white bg-white overflow-hidden shadow-md shrink-0">
                      <img
                        src={store.logo}
                        alt={store.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="pt-7">
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-bold text-base text-[#0F2F2A] group-hover:text-[#2F6F4E] transition">
                          {store.name}
                        </h3>
                        {store.isVerified && (
                          <span title="Verified Merchant">
                            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-gray-400" />
                        <span>{store.district}, Bangladesh</span>
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-[#556961] leading-relaxed line-clamp-3">
                    {store.description}
                  </p>

                  {/* Highlights */}
                  <div className="pt-2 border-t border-[#EEF2EF] grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-gray-400 text-[10px] uppercase font-bold block">Catalog</span>
                      <span className="font-bold text-[#0F2F2A]">{store.totalProducts} Verified Items</span>
                    </div>
                    <div>
                      <span className="text-gray-400 text-[10px] uppercase font-bold block">Delivered Orders</span>
                      <span className="font-bold text-[#2F6F4E]">{store.totalSales.toLocaleString()}+ Packages</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-5 sm:p-6 pt-0">
                <Link
                  href={`/stores/${store.slug}`}
                  className="w-full py-2.5 px-4 bg-[#FAFCF9] hover:bg-[#0F2F2A] hover:text-white border border-[#E0E8E1] hover:border-[#0F2F2A] text-[#0F2F2A] text-xs font-bold uppercase tracking-wider rounded-xs flex items-center justify-center gap-2 transition"
                >
                  <span>Visit Storefront</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Merchant Onboarding Callout */}
        <div className="bg-[#0F2F2A] text-white rounded-xs p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight font-serif sm:font-sans">
              Are you a creator or social merchant in Bangladesh?
            </h2>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-normal">
              Join Elyqor’s verified network. Sync your Facebook catalog, offer nationwide COD with doorstep inspection, and receive direct payments within 24 hours of delivery.
            </p>
          </div>

          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-black text-xs font-bold px-7 py-3.5 rounded-xs transition tracking-wider uppercase shrink-0 shadow-lg"
          >
            <span>Register as Merchant</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}

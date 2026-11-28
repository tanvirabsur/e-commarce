"use client";

import { useState, useEffect } from "react";
import { Truck, MapPin, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { cartApi } from "@/lib/api-client";

interface DistrictRate {
  name: string;
  eta: string;
  fee: number;
  freeThreshold: number;
  courier: string;
}

const DISTRICT_DATA: Record<string, DistrictRate> = {
  dhaka: {
    name: "Dhaka Metro (Gulshan, Dhanmondi, Uttara, Mirpur, Old Dhaka)",
    eta: "24 – 48 Hours",
    fee: 60,
    freeThreshold: 1500,
    courier: "Steadfast Express & Pathao Same-Day",
  },
  chittagong: {
    name: "Chittagong (Agrabad, Nasirabad, GEC, Halishahar)",
    eta: "48 – 72 Hours",
    fee: 120,
    freeThreshold: 2000,
    courier: "Steadfast Direct Hub Delivery",
  },
  sylhet: {
    name: "Sylhet (Zindabazar, Amberkhana, Shahjalal Uposhohor)",
    eta: "48 – 72 Hours",
    fee: 120,
    freeThreshold: 2000,
    courier: "Steadfast Courier Network",
  },
  rajshahi: {
    name: "Rajshahi (Shaheb Bazar, Kazla, Motihar)",
    eta: "48 – 72 Hours",
    fee: 120,
    freeThreshold: 2000,
    courier: "Steadfast Courier Network",
  },
  khulna: {
    name: "Khulna (Shibbari, Daulatpur, Khalishpur)",
    eta: "48 – 72 Hours",
    fee: 120,
    freeThreshold: 2000,
    courier: "Steadfast Courier Network",
  },
  barisal: {
    name: "Barisal (Sadart Road, Natun Bazar)",
    eta: "48 – 72 Hours",
    fee: 120,
    freeThreshold: 2000,
    courier: "Steadfast Courier Network",
  },
  other: {
    name: "All Other Districts & Upazilas across Bangladesh",
    eta: "72 Hours",
    fee: 120,
    freeThreshold: 2000,
    courier: "Steadfast Nationwide 64 District Coverage",
  },
};

export default function DeliveryEstimator() {
  const [selectedDistrict, setSelectedDistrict] = useState<string>("dhaka");
  const [liveRate, setLiveRate] = useState<any | null>(null);

  useEffect(() => {
    let active = true;
    cartApi
      .getQuote([{ id: "prd_01", quantity: 1 }], selectedDistrict)
      .then((res) => {
        if (active && res.success && res.data) {
          setLiveRate(res.data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [selectedDistrict]);

  const fallback = DISTRICT_DATA[selectedDistrict] || DISTRICT_DATA.other;
  const rate = {
    ...fallback,
    fee: liveRate ? liveRate.shippingCharge : fallback.fee,
    eta: liveRate?.estimatedDeliveryTime || fallback.eta,
    freeThreshold: liveRate?.freeDeliveryThreshold || fallback.freeThreshold,
  };

  return (
    <section className="w-full bg-[#FAFCF9] py-14 sm:py-18 font-sans border-b border-[#E3EAE4]">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="bg-white border border-[#E3EAE4] rounded-xs p-6 sm:p-10 shadow-2xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Context & Selector (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2F2A] tracking-tight font-serif sm:font-sans">
              Delivery & COD Estimator
            </h2>

            <p className="text-xs text-[#556961] leading-relaxed">
              Check delivery speed, shipping cost, and doorstep inspection eligibility for your district in Bangladesh.
            </p>

            <div className="space-y-2 pt-2">
              <label htmlFor="district-select" className="text-xs font-bold text-[#0F2F2A] uppercase tracking-wider block">
                Select Your Delivery Location:
              </label>
              <div className="relative">
                <select
                  id="district-select"
                  value={selectedDistrict}
                  onChange={(e) => setSelectedDistrict(e.target.value)}
                  className="w-full bg-[#FAFCF9] border border-[#E0E8E1] px-4 py-3 rounded-xs text-xs font-semibold text-[#0F2F2A] focus:outline-none focus:border-[#2F6F4E] cursor-pointer shadow-2xs"
                >
                  <option value="dhaka">Dhaka Metro Area</option>
                  <option value="chittagong">Chittagong Division</option>
                  <option value="sylhet">Sylhet Division</option>
                  <option value="rajshahi">Rajshahi Division</option>
                  <option value="khulna">Khulna Division</option>
                  <option value="barisal">Barisal Division</option>
                  <option value="other">Other 58 Districts (Steadfast Coverage)</option>
                </select>
                <MapPin className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Right Column: Live Calculated Estimate (7 cols) */}
          <div className="lg:col-span-7 bg-[#F6FAF7] border border-[#E0E8E1] p-6 sm:p-8 rounded-xs space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-[#E3EAE4] pb-4">
              <div>
                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Destination</p>
                <p className="font-bold text-sm text-[#0F2F2A] mt-0.5">{rate.name}</p>
              </div>
              <span className="bg-emerald-100 text-[#2F6F4E] text-[10px] font-bold px-2.5 py-1 rounded-xs uppercase tracking-wider shrink-0">
                100% COD Available
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <span className="text-gray-400 text-[10px] uppercase font-bold block">Estimated Delivery</span>
                <span className="font-extrabold text-sm text-[#0F2F2A]">{rate.eta}</span>
                <span className="text-[10px] text-gray-500 block">{rate.courier}</span>
              </div>

              <div>
                <span className="text-gray-400 text-[10px] uppercase font-bold block">Delivery Charge</span>
                <span className="font-extrabold text-sm text-[#0F2F2A]">৳ {rate.fee}</span>
                <span className="text-[10px] text-[#2F6F4E] font-medium block">
                  FREE over ৳ {rate.freeThreshold.toLocaleString()}
                </span>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <span className="text-gray-400 text-[10px] uppercase font-bold block">Inspection Guarantee</span>
                <span className="font-bold text-xs text-[#2F6F4E] flex items-center gap-1 mt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Open Box at Door</span>
                </span>
                <span className="text-[10px] text-gray-500 block">Check before paying</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#556961]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2F6F4E]" />
                <span>Real-time SMS tracking updates on every order</span>
              </span>

              <Link
                href="/tracking"
                className="font-bold text-[#0F2F2A] hover:text-[#2F6F4E] flex items-center gap-1 hover:underline"
              >
                <span>Track an Existing Order</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

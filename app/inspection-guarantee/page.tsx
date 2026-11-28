"use client";

import Link from "next/link";
import { ShieldCheck, Truck, CheckCircle2, AlertCircle, RefreshCw, PhoneCall, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function InspectionGuaranteePage() {
  const steps = [
    {
      num: "01",
      title: "Steadfast Courier Arrives at Your Door",
      desc: "Our delivery partner brings your parcel directly to your address anywhere across all 64 districts in Bangladesh.",
    },
    {
      num: "02",
      title: "Open the Parcel in Front of the Rider",
      desc: "Carefully open the outer security packaging. Check the product fabric, color, dimensions, and hardware before making any payment.",
    },
    {
      num: "03",
      title: "Pay Only When 100% Satisfied",
      desc: "Hand over the Cash on Delivery amount, or scan the rider's bKash/Nagad QR code only after confirming the product matches the listing.",
    },
    {
      num: "04",
      title: "Zero-Penalty Instant Doorstep Rejection",
      desc: "If the product is damaged, wrong variant, or fails your inspection, hand it straight back to the rider. You pay nothing for the product.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFCF9] text-[#0F2F2A] flex flex-col font-sans selection:bg-[#2F6F4E] selection:text-white antialiased">
      <Navbar />

      <main className="flex-1 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-10 sm:py-16 space-y-16">
        {/* Header */}
        <div className="space-y-4 max-w-3xl">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0F2F2A] uppercase font-serif sm:font-sans">
            Doorstep Open-Box Inspection
          </h1>
          <p className="text-xs sm:text-base text-[#556961] leading-relaxed">
            In Bangladesh, buying from social media merchants often comes with anxiety over fake products or poor quality. Elyqor eliminates that completely with certified doorstep inspection.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.num}
              className="bg-white border border-[#E3EAE4] p-6 sm:p-7 rounded-xs space-y-4 shadow-2xs flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#2F6F4E] font-serif sm:font-sans">
                  {step.num}
                </span>
                <h3 className="font-bold text-sm sm:text-base text-[#0F2F2A]">
                  {step.title}
                </h3>
                <p className="text-xs text-[#556961] leading-relaxed">
                  {step.desc}
                </p>
              </div>
              <div className="pt-3 border-t border-[#F0F4F0] flex items-center gap-1.5 text-[11px] text-[#2F6F4E] font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Certified Elyqor Protocol</span>
              </div>
            </div>
          ))}
        </div>

        {/* Courier Rider Guideline Banner */}
        <div className="bg-[#0F2F2A] text-white p-8 sm:p-10 rounded-xs flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif sm:font-sans">
              What If a Courier Rider Refuses Inspection?
            </h2>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-normal">
              Every parcel shipped through Elyqor has an official invoice stating <strong className="text-emerald-400">&quot;OPEN BOX INSPECTION PERMITTED BEFORE PAYMENT&quot;</strong>. If any delivery officer objects, call our emergency concierge immediately while the rider is at your door.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-xs shrink-0 space-y-2 text-center sm:text-left">
            <p className="text-[11px] text-white/70 uppercase tracking-wider font-bold">Live Doorstep Helpline</p>
            <p className="text-lg font-extrabold text-emerald-400 font-mono">+880 1800-ELYQOR</p>
            <p className="text-[11px] text-white/60">Available 9:00 AM – 10:00 PM Daily</p>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2F2A] font-serif sm:font-sans">
            Why Elyqor is Different from Ordinary Social Commerce
          </h2>

          <div className="overflow-x-auto bg-white border border-[#E3EAE4] rounded-xs shadow-2xs">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F6FAF7] border-b border-[#E3EAE4] text-[#0F2F2A] uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="p-4 sm:p-5 font-bold">Feature</th>
                  <th className="p-4 sm:p-5 font-bold text-[#2F6F4E]">Elyqor Social Commerce</th>
                  <th className="p-4 sm:p-5 font-bold text-gray-400">Regular Facebook / Instagram Sellers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2EF]">
                <tr>
                  <td className="p-4 sm:p-5 font-bold">Doorstep Open-Box Inspection</td>
                  <td className="p-4 sm:p-5 text-[#2F6F4E] font-bold">✓ 100% Permitted Before Payment</td>
                  <td className="p-4 sm:p-5 text-gray-500">✗ Sealed box only; pay before seeing</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold">Return If Dissatisfied</td>
                  <td className="p-4 sm:p-5 text-[#2F6F4E] font-bold">✓ Instant Return at Zero Fee</td>
                  <td className="p-4 sm:p-5 text-gray-500">✗ Often blocked or no returns allowed</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold">Merchant Verification</td>
                  <td className="p-4 sm:p-5 text-[#2F6F4E] font-bold">✓ Trade License & Identity Vetted</td>
                  <td className="p-4 sm:p-5 text-gray-500">✗ Anonymous Facebook pages</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold">Post-Delivery Exchange</td>
                  <td className="p-4 sm:p-5 text-[#2F6F4E] font-bold">✓ 7-Day Hassle-Free Doorstep Pickup</td>
                  <td className="p-4 sm:p-5 text-gray-500">✗ Customer must bear courier costs</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* CTA to Shop */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#E0E8E1]">
          <div>
            <h3 className="font-bold text-base text-[#0F2F2A]">Ready to experience risk-free shopping?</h3>
            <p className="text-xs text-[#556961]">Shop our newest drops from verified Bangladeshi creators today.</p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-[#0F2F2A] hover:bg-[#2F6F4E] text-white text-xs font-bold px-7 py-3 rounded-xs uppercase tracking-wider transition shadow-xs"
          >
            <span>Browse All Collections</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}

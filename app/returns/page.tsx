"use client";

import { useState } from "react";
import Link from "next/link";
import { RefreshCw, CheckCircle2, Package, Truck, ArrowRight, ShieldAlert } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function ReturnsPage() {
  const [orderId, setOrderId] = useState("");
  const [phone, setPhone] = useState("");
  const [reason, setReason] = useState("size_issue");
  const [solution, setSolution] = useState("exchange");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId || !phone) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FAFCF9] text-[#0F2F2A] flex flex-col font-sans selection:bg-[#2F6F4E] selection:text-white antialiased">
      <Navbar />

      <main className="flex-1 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-10 sm:py-16 space-y-16">
        {/* Header */}
        <div className="space-y-4 max-w-3xl">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0F2F2A] uppercase font-serif sm:font-sans">
            7-Day Exchange & Returns
          </h1>
          <p className="text-xs sm:text-base text-[#556961] leading-relaxed">
            We want you to love everything you order on Elyqor. If an item doesn&apos;t fit or meet your expectations, we arrange a doorstep pickup from your address with zero hassle.
          </p>
        </div>

        {/* 3 Step Return Process */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#E3EAE4] p-6 rounded-xs space-y-3 shadow-2xs">
            <span className="text-xl font-extrabold text-[#2F6F4E]">01</span>
            <h3 className="font-bold text-sm sm:text-base text-[#0F2F2A]">Submit Online Request</h3>
            <p className="text-xs text-[#556961] leading-relaxed">
              Enter your Order ID and phone number below. Select whether you would like a size replacement or full refund.
            </p>
          </div>

          <div className="bg-white border border-[#E3EAE4] p-6 rounded-xs space-y-3 shadow-2xs">
            <span className="text-xl font-extrabold text-[#2F6F4E]">02</span>
            <h3 className="font-bold text-sm sm:text-base text-[#0F2F2A]">Doorstep Reverse Pickup</h3>
            <p className="text-xs text-[#556961] leading-relaxed">
              Our courier rider picks up the package directly from your home. You don&apos;t need to visit any courier branch.
            </p>
          </div>

          <div className="bg-white border border-[#E3EAE4] p-6 rounded-xs space-y-3 shadow-2xs">
            <span className="text-xl font-extrabold text-[#2F6F4E]">03</span>
            <h3 className="font-bold text-sm sm:text-base text-[#0F2F2A]">Instant Dispatch or Refund</h3>
            <p className="text-xs text-[#556961] leading-relaxed">
              Replacement item is dispatched immediately, or 100% refund is issued to your bKash/Nagad wallet within 24 hours.
            </p>
          </div>
        </div>

        {/* Return Submission Form Card */}
        <div className="max-w-3xl bg-white border border-[#E3EAE4] rounded-xs p-6 sm:p-10 shadow-2xs">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F2F2A] mb-2 font-serif sm:font-sans">
            Initiate a Return or Exchange
          </h2>
          <p className="text-xs text-[#556961] mb-6">
            Applicable for orders delivered within the last 7 calendar days.
          </p>

          {submitted ? (
            <div className="bg-[#F1F7ED] border border-[#2F6F4E]/30 p-6 rounded-xs space-y-3">
              <div className="flex items-center gap-2 text-[#2F6F4E] font-bold text-sm">
                <CheckCircle2 className="w-5 h-5" />
                <span>Return Request #{orderId} Registered Successfully!</span>
              </div>
              <p className="text-xs text-[#556961] leading-relaxed">
                Our support team has verified your request. A Steadfast courier representative will contact you at <strong>{phone}</strong> within 24 hours to schedule doorstep pickup.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setOrderId("");
                  setPhone("");
                }}
                className="mt-2 text-xs font-bold text-[#2F6F4E] underline block"
              >
                Submit another return request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#0F2F2A] uppercase tracking-wider">
                    Order ID *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ORD-2026-8941"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    className="w-full bg-[#FAFCF9] border border-[#E0E8E1] px-3.5 py-2.5 rounded-xs text-xs text-[#0F2F2A] focus:outline-none focus:border-[#2F6F4E]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#0F2F2A] uppercase tracking-wider">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 01712345678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#FAFCF9] border border-[#E0E8E1] px-3.5 py-2.5 rounded-xs text-xs text-[#0F2F2A] focus:outline-none focus:border-[#2F6F4E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#0F2F2A] uppercase tracking-wider">
                    Reason for Return
                  </label>
                  <select
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full bg-[#FAFCF9] border border-[#E0E8E1] px-3.5 py-2.5 rounded-xs text-xs text-[#0F2F2A] focus:outline-none focus:border-[#2F6F4E]"
                  >
                    <option value="size_issue">Size does not fit (Too large / small)</option>
                    <option value="fabric_color">Color or fabric different from images</option>
                    <option value="defective">Manufacturing defect or damaged</option>
                    <option value="wrong_item">Received wrong item</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#0F2F2A] uppercase tracking-wider">
                    Desired Resolution
                  </label>
                  <select
                    value={solution}
                    onChange={(e) => setSolution(e.target.value)}
                    className="w-full bg-[#FAFCF9] border border-[#E0E8E1] px-3.5 py-2.5 rounded-xs text-xs text-[#0F2F2A] focus:outline-none focus:border-[#2F6F4E]"
                  >
                    <option value="exchange">Exchange for different size / color</option>
                    <option value="refund_bkash">Full Refund to bKash</option>
                    <option value="refund_nagad">Full Refund to Nagad</option>
                    <option value="store_credit">Store Credit Coupon (+5% Bonus)</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 bg-[#0F2F2A] hover:bg-[#2F6F4E] text-white font-bold text-xs uppercase tracking-wider rounded-xs transition shadow-xs"
              >
                Submit Return Request
              </button>
            </form>
          )}
        </div>

        {/* Return Conditions Checklist */}
        <div className="bg-[#F6FAF7] border border-[#E0E8E1] p-6 sm:p-8 rounded-xs space-y-4">
          <h3 className="font-bold text-sm text-[#0F2F2A] uppercase tracking-wider">
            Important Return Conditions
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[#556961]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#2F6F4E] shrink-0 mt-0.5" />
              <span>Items must have original brand tags attached and be unwashed/unworn.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#2F6F4E] shrink-0 mt-0.5" />
              <span>Footwear must be returned in the original branded shoe box with dust bag.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#2F6F4E] shrink-0 mt-0.5" />
              <span>Electronics must include all original cords, warranty cards, and packaging.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#2F6F4E] shrink-0 mt-0.5" />
              <span>Perishable food and custom tailored silks are non-exchangeable unless defective.</span>
            </li>
          </ul>
        </div>
      </main>

      <Footer />
    </div>
  );
}

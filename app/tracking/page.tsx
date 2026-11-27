"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Truck, 
  Search, 
  Package, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  Phone,
  ArrowRight
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function TrackingPage() {
  const [orderQuery, setOrderQuery] = useState("ORD-2026-8941");
  const [searched, setSearched] = useState(true);

  const mockOrder = {
    id: "ORD-2026-8941",
    customerName: "Sabbir Ahmed",
    phone: "+880 1755-123456",
    address: "House 24, Road 7, Sector 3, Uttara, Dhaka",
    item: "Ultra 2 Titanium Smartwatch - 2.19\" AMOLED",
    qty: 1,
    totalPrice: 1850,
    courier: "Steadfast Express Logistics",
    trackingCode: "SF-892147160",
    estimatedDelivery: "Tomorrow by 5:00 PM",
    steps: [
      { title: "Order Confirmed & Verified", time: "Nov 26, 10:15 AM", done: true, desc: "Order details verified by Elyqor Concierge" },
      { title: "Packed by Merchant Atelier", time: "Nov 26, 02:40 PM", done: true, desc: "Quality seal and inspection badge applied" },
      { title: "Dispatched to Courier Hub", time: "Nov 27, 08:30 AM", done: true, desc: "Package sorted at Tejgaon Logistics Center" },
      { title: "Out for Doorstep Delivery", time: "Today, 11:00 AM", done: true, current: true, desc: "Rider on the way. Doorstep inspection enabled." },
      { title: "Payment & Inspection Completed", time: "Pending", done: false, desc: "Inspect items and hand over Cash on Delivery" }
    ]
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderQuery) return;
    setSearched(true);
  };

  return (
    <div className="min-h-screen bg-[#FAFCF9] text-[#0F2F2A] flex flex-col font-sans selection:bg-[#2F6F4E] selection:text-white antialiased">
      <Navbar />

      <main className="flex-1 w-full">
        {/* Hero Section with Ambient Background */}
        <div className="relative bg-black text-white py-14 sm:py-20 overflow-hidden">
          <div className="absolute inset-0 z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=2000&q=85"
              alt="Express Logistics"
              className="w-full h-full object-cover filter brightness-[0.35] contrast-[1.10]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/75" />
          </div>

          <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 relative z-10 space-y-4">
            <span className="text-xs uppercase tracking-widest text-emerald-400 font-bold block">
              Live Courier Radar
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight uppercase font-serif sm:font-sans">
              Track Your Package
            </h1>
            <p className="text-xs sm:text-base text-white/80 max-w-xl leading-relaxed">
              Real-time dispatch telemetry for Steadfast and Paperfly couriers across all 64 districts in Bangladesh.
            </p>

            {/* Quick Search Bar */}
            <form onSubmit={handleSearch} className="max-w-xl pt-2">
              <div className="bg-black/60 backdrop-blur-xl border border-white/25 rounded-xs p-1.5 flex items-center justify-between transition shadow-xl">
                <div className="flex items-center gap-2 pl-3 flex-1">
                  <Search className="w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={orderQuery}
                    onChange={(e) => setOrderQuery(e.target.value)}
                    placeholder="Enter Order ID (e.g. ORD-2026-8941) or Mobile..."
                    className="bg-transparent text-xs text-white placeholder:text-slate-400 py-1.5 focus:outline-none flex-1 font-mono"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="bg-white hover:bg-emerald-400 hover:text-black text-[#0F2F2A] font-extrabold text-xs px-6 py-2.5 rounded-xs transition shrink-0 uppercase tracking-wider"
                >
                  Track Order
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Order Details & Stepper */}
        {searched && (
          <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Stepper Timeline (8 cols) */}
              <div className="lg:col-span-8 bg-white border border-slate-200 p-6 sm:p-9 rounded-xs shadow-2xs space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600 block">
                      Live Delivery Progress
                    </span>
                    <h2 className="text-xl font-bold text-[#0F2F2A] mt-0.5 font-mono">
                      {mockOrder.id}
                    </h2>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="bg-[#F1F7ED] text-[#2F6F4E] border border-[#2F6F4E]/30 px-3 py-1 rounded-xs text-xs font-bold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                      <span>Out for Delivery</span>
                    </span>
                  </div>
                </div>

                {/* Timeline list */}
                <div className="space-y-6 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                  {mockOrder.steps.map((step, idx) => (
                    <div key={idx} className="relative flex items-start gap-4 text-xs">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 z-10 ${
                        step.current 
                          ? "bg-emerald-600 text-white ring-4 ring-emerald-100" 
                          : step.done 
                            ? "bg-[#0F2F2A] text-white" 
                            : "bg-slate-100 text-slate-400 border border-slate-300"
                      }`}>
                        {step.done ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-3.5 h-3.5" />}
                      </div>
                      <div className="flex-1 pt-0.5">
                        <div className="flex items-center justify-between">
                          <h4 className={`font-bold text-sm ${step.current ? "text-emerald-700 font-extrabold" : "text-[#0F2F2A]"}`}>
                            {step.title}
                          </h4>
                          <span className="text-slate-400 text-[11px] font-mono">{step.time}</span>
                        </div>
                        <p className="text-slate-500 mt-0.5">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* COD Doorstep Reminder Banner */}
                <div className="bg-[#F1F7ED] border border-[#2F6F4E]/30 p-4 rounded-xs flex items-center gap-3 text-xs text-[#0F2F2A]">
                  <ShieldCheck className="w-5 h-5 text-[#2F6F4E] shrink-0" />
                  <span>
                    <strong>Doorstep Inspection Active:</strong> When the rider arrives, open the parcel and inspect your items before handing over <strong>৳ {mockOrder.totalPrice.toLocaleString()}</strong>.
                  </span>
                </div>
              </div>

              {/* Order Meta & Courier Card (4 cols) */}
              <div className="lg:col-span-4 space-y-5">
                <div className="bg-white border border-slate-200 p-6 rounded-xs shadow-2xs space-y-4 text-xs">
                  <h3 className="font-bold text-sm text-[#0F2F2A] pb-3 border-b border-slate-200">
                    Shipment Details
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <span className="text-slate-400 text-[10px] uppercase font-bold block">Delivery Address</span>
                      <p className="font-semibold text-[#0F2F2A] mt-0.5">{mockOrder.address}</p>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] uppercase font-bold block">Recipient & Phone</span>
                      <p className="font-semibold text-[#0F2F2A] mt-0.5">{mockOrder.customerName} ({mockOrder.phone})</p>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] uppercase font-bold block">Courier Partner</span>
                      <p className="font-semibold text-[#0F2F2A] mt-0.5">{mockOrder.courier}</p>
                      <p className="text-slate-500 font-mono text-[11px]">Consignment: {mockOrder.trackingCode}</p>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] uppercase font-bold block">Payment Method</span>
                      <p className="font-bold text-[#2F6F4E] mt-0.5">Cash on Delivery (৳ {mockOrder.totalPrice.toLocaleString()})</p>
                    </div>
                  </div>
                </div>

                {/* Support Box */}
                <div className="bg-[#0F2F2A] text-white p-6 rounded-xs shadow-2xs space-y-3 text-xs">
                  <h4 className="font-bold text-sm uppercase text-emerald-400">Need Delivery Assistance?</h4>
                  <p className="text-white/80 leading-relaxed">
                    Our Dhaka concierge desk is on standby to coordinate directly with your courier rider.
                  </p>
                  <a
                    href="tel:+8809612000000"
                    className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-emerald-300 underline"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Hotline: +880 9612-000000</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

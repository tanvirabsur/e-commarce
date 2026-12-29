"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, PackageCheck, Search, Truck, XCircle } from "lucide-react";
import { useLighter } from "./LighterProvider";
import LighterSubHeader from "./LighterSubHeader";
import LighterSubFooter from "./LighterSubFooter";

interface TrackResult {
  orderNumber: string;
  status: string;
  courierProvider: string;
  trackingNumber: string;
  district: string;
  itemCount: number;
  total: number;
  createdAt: string;
  updatedAt: string;
  items: Array<{ name: string; quantity: number }>;
}

const STEPS = [
  { key: "pending", label: "Order Placed", desc: "Received at dispatch desk" },
  { key: "confirmed", label: "Confirmed", desc: "Verified by phone call" },
  { key: "packed", label: "Bench Checked", desc: "Inspected & velvet boxed" },
  { key: "shipped", label: "Dispatched", desc: "Handed to courier rider" },
  { key: "delivered", label: "Delivered", desc: "Completed open-box COD" },
];

export default function LighterTrackPage() {
  const { config } = useLighter();
  const accent = config.accentColor || "#A4004F";

  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TrackResult | null>(null);

  const lookup = async (code: string) => {
    if (!code.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch(`/api/lighter/track/${encodeURIComponent(code.trim())}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || "No order matched that reference or phone number.");
      } else {
        setResult(data.order);
      }
    } catch {
      setError("Could not reach tracking service. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const activeIdx = result ? STEPS.findIndex((s) => s.key === result.status) : -1;

  return (
    <div
      className="min-h-screen bg-[#FAF9F7] text-[#111011]"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <LighterSubHeader />

      <main className="max-w-[1140px] mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <p className="text-[11px] uppercase tracking-[0.32em] font-bold" style={{ color: accent }}>
            Live Courier Radar
          </p>
          <h1
            className="text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-none"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Track Your Parcel
          </h1>
          <p className="text-sm text-[#5B5256] leading-relaxed">
            Enter your <span className="font-mono font-semibold text-[#111011]">EMB-2026-XXXX</span>{" "}
            order reference, Steadfast/Pathao tracking ID, or checkout phone number.
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E4DDDF] p-6 sm:p-10 shadow-[0_24px_50px_-32px_rgba(17,16,17,0.18)] space-y-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              lookup(query);
            }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#8A8084] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="EMB-2026-1001 or 01718..."
                className="w-full bg-[#FAF9F7] border border-[#D8CFD3] pl-11 pr-4 py-4 text-sm text-[#111011] focus:outline-none focus:border-[#A4004F]"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="ember-btn-sheen px-8 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-white transition disabled:opacity-50"
              style={{ backgroundColor: accent }}
            >
              {loading ? "Checking…" : "Locate Parcel"}
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#7A7175]">
            <span className="font-semibold uppercase tracking-[0.16em]">Sample orders:</span>
            {["EMB-2026-1001", "EMB-2026-1002"].map((demo) => (
              <button
                key={demo}
                type="button"
                onClick={() => {
                  setQuery(demo);
                  lookup(demo);
                }}
                className="px-3 py-1 border border-[#DFD7DA] bg-[#FAF9F7] hover:border-[#A4004F] hover:text-[#A4004F] font-mono font-semibold transition"
              >
                {demo}
              </button>
            ))}
          </div>

          {error && (
            <div className="p-4 border border-red-200 bg-red-50 text-red-700 text-xs flex items-center gap-2.5">
              <XCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {result && (
            <div className="pt-8 border-t border-[#E8E0E4] space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] font-bold text-[#7A7175]">
                    Order Reference
                  </p>
                  <p
                    className="text-2xl font-bold font-mono text-[#111011] mt-0.5"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {result.orderNumber}
                  </p>
                  <p className="text-xs text-[#6E6568] mt-1">
                    {result.courierProvider} · Tracking:{" "}
                    <span className="font-mono font-semibold text-[#111011]">
                      {result.trackingNumber}
                    </span>
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="text-[10px] uppercase tracking-[0.22em] font-bold text-[#7A7175]">
                    Total Payable · {result.district}
                  </p>
                  <p
                    className="text-2xl font-bold tabular-nums mt-0.5"
                    style={{ color: accent, fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {result.total.toLocaleString()} Tk
                  </p>
                </div>
              </div>

              {result.status === "cancelled" ? (
                <div className="p-4 border border-red-200 bg-red-50 text-red-700 text-sm">
                  This order has been cancelled. Contact support on {config.contact.hotline}.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
                  {STEPS.map((step, idx) => {
                    const done = idx <= activeIdx;
                    const current = idx === activeIdx;
                    return (
                      <div
                        key={step.key}
                        className="p-4 border space-y-2 transition"
                        style={{
                          borderColor: current ? accent : done ? "#111011" : "#E8E0E4",
                          backgroundColor: current ? "#FAF5F8" : "#FAF9F7",
                        }}
                      >
                        <div
                          className="w-7 h-7 flex items-center justify-center border"
                          style={{
                            borderColor: done ? accent : "#D8CFD3",
                            backgroundColor: done ? accent : "transparent",
                            color: done ? "#FFFFFF" : "#9E9498",
                          }}
                        >
                          {idx === 3 ? (
                            <Truck className="w-3.5 h-3.5" />
                          ) : idx === 4 ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : idx === 2 ? (
                            <PackageCheck className="w-3.5 h-3.5" />
                          ) : (
                            <Clock className="w-3.5 h-3.5" />
                          )}
                        </div>
                        <p className={`text-xs font-bold ${done ? "text-[#111011]" : "text-[#9A9094]"}`}>
                          {step.label}
                        </p>
                        <p className="text-[11px] text-[#7A7175]">{step.desc}</p>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="border-t border-[#EFE8EB] pt-5 space-y-2">
                <p className="text-[10px] uppercase tracking-[0.22em] font-bold text-[#7A7175]">
                  Items in Parcel ({result.itemCount})
                </p>
                {result.items.map((item, idx) => (
                  <p key={idx} className="text-sm font-medium text-[#2A2527]">
                    {item.quantity}× {item.name}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="text-center text-xs text-[#6E6568]">
          Need urgent courier help? Call{" "}
          <a href={`tel:${config.contact.hotline}`} className="font-bold text-[#111011] underline">
            {config.contact.hotline}
          </a>{" "}
          or{" "}
          <Link href="/lighter" className="font-bold underline" style={{ color: accent }}>
            return to collection
          </Link>
          .
        </div>
      </main>

      <LighterSubFooter />
    </div>
  );
}

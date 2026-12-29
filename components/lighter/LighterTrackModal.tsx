"use client";

import { useState } from "react";
import { X, Search, PackageCheck, Truck, Clock, CheckCircle2, XCircle } from "lucide-react";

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
  { key: "pending", label: "Order Placed" },
  { key: "confirmed", label: "Confirmed" },
  { key: "packed", label: "Bench Checked & Packed" },
  { key: "shipped", label: "Dispatched" },
  { key: "delivered", label: "Delivered" },
];

export default function LighterTrackModal({
  isOpen,
  onClose,
  accentColor,
}: {
  isOpen: boolean;
  onClose: () => void;
  accentColor: string;
}) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TrackResult | null>(null);

  if (!isOpen) return null;

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch(`/api/lighter/track/${encodeURIComponent(query.trim())}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || "Order not found.");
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-[#171512]/50 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg bg-[#FFFFFF] border border-[#E4DDD0] text-[#171512] p-6 sm:p-8 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 text-[#7A7163] hover:text-[#171512] transition"
          aria-label="Close tracking modal"
        >
          <X className="w-4 h-4" />
        </button>

        <p
          className="text-[10px] uppercase tracking-[0.26em] font-semibold mb-2"
          style={{ color: accentColor }}
        >
          Courier Lookup
        </p>
        <h2
          className="text-3xl font-bold tracking-[-0.025em] mb-2 text-[#111011]"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Track Your Order
        </h2>
        <p className="text-xs text-[#6B6255] mb-6 leading-relaxed">
          Enter your order number (e.g.{" "}
          <span className="text-[#171512] font-mono font-semibold">EMB-2026-1001</span>), courier
          tracking ID, or phone number.
        </p>

        <form onSubmit={handleTrack} className="flex gap-2 mb-6">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-[#8A8070] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="EMB-2026-1001 or 017..."
              className="w-full bg-[#FAF8F4] border border-[#DCD4C6] pl-9 pr-3 py-2.5 text-xs text-[#171512] placeholder:text-[#9A9080] focus:outline-none transition"
              style={{ borderColor: query ? accentColor : undefined }}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFFFFF] transition hover:opacity-90 disabled:opacity-50"
            style={{ backgroundColor: "#171512" }}
          >
            {loading ? "Checking" : "Track"}
          </button>
        </form>

        {error && (
          <div className="p-3.5 border border-red-200 bg-red-50 text-red-700 text-xs flex items-center gap-2">
            <XCircle className="w-4 h-4 shrink-0 text-red-500" />
            <span>{error}</span>
          </div>
        )}

        {result && (
          <div className="border-t border-[#E6DFD3] pt-5 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold text-[#171512]">{result.orderNumber}</p>
                <p className="text-[11px] text-[#7A7163] mt-0.5">
                  {result.courierProvider} · {result.trackingNumber}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold tabular-nums" style={{ color: accentColor }}>
                  ৳{result.total.toLocaleString()}
                </p>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#7A7163]">
                  {result.district}
                </p>
              </div>
            </div>

            {result.status === "cancelled" ? (
              <div className="p-3.5 border border-red-200 bg-red-50 text-red-700 text-xs">
                This order has been cancelled. Contact support for details.
              </div>
            ) : (
              <div className="space-y-2.5">
                {STEPS.map((step, idx) => {
                  const done = idx <= activeIdx;
                  const current = idx === activeIdx;
                  return (
                    <div key={step.key} className="flex items-center gap-3 text-xs">
                      <span
                        className="w-5 h-5 flex items-center justify-center border shrink-0"
                        style={{
                          borderColor: done ? accentColor : "#D8D0C2",
                          backgroundColor: done ? accentColor : "transparent",
                          color: done ? "#FFFFFF" : "#9E9484",
                        }}
                      >
                        {idx === 3 ? (
                          <Truck className="w-3 h-3" />
                        ) : idx === 4 ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : idx === 2 ? (
                          <PackageCheck className="w-3 h-3" />
                        ) : (
                          <Clock className="w-3 h-3" />
                        )}
                      </span>
                      <span className={done ? "text-[#171512] font-medium" : "text-[#9A9080]"}>
                        {step.label}
                      </span>
                      {current && (
                        <span
                          className="ml-auto text-[10px] uppercase tracking-[0.18em] font-semibold"
                          style={{ color: accentColor }}
                        >
                          Current
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            <div className="pt-3 border-t border-[#ECE6DB] space-y-1">
              {result.items.map((item, idx) => (
                <p key={idx} className="text-[11px] text-[#5F574B]">
                  {item.quantity}× {item.name}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

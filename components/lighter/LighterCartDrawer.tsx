"use client";

import { useState, useMemo, useEffect } from "react";
import { X, Minus, Plus, Trash2, CheckCircle2, ArrowRight, ArrowLeft, ShieldCheck } from "lucide-react";
import { calculateLighterTotals } from "@/lib/lighter-defaults";
import type {
  LighterBundleTiers,
  LighterOrder,
  LighterShippingConfig,
  LighterShippingZone,
} from "@/lib/lighter-types";

export interface LighterBagItem {
  productId: string;
  name: string;
  brand: string;
  sku: string;
  imageUrl: string;
  price: number;
  stock: number;
  quantity: number;
}

export default function LighterCartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClearBag,
  bundleTiers,
  shipping,
  accentColor,
  hotline,
  defaultGiftNote = "",
}: {
  isOpen: boolean;
  onClose: () => void;
  items: LighterBagItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClearBag: () => void;
  bundleTiers: LighterBundleTiers;
  shipping: LighterShippingConfig;
  accentColor: string;
  hotline: string;
  defaultGiftNote?: string;
}) {
  const [step, setStep] = useState<"bag" | "checkout" | "success">("bag");
  const [shippingZone, setShippingZone] = useState<LighterShippingZone>("inside_dhaka");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "bkash">("cod");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [district, setDistrict] = useState("Dhaka");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [bkashTrxId, setBkashTrxId] = useState("");
  const [notes, setNotes] = useState(defaultGiftNote);

  useEffect(() => {
    if (defaultGiftNote) setNotes(defaultGiftNote);
  }, [defaultGiftNote]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [placedOrder, setPlacedOrder] = useState<LighterOrder | null>(null);

  const calc = useMemo(
    () => calculateLighterTotals(items, bundleTiers, shipping, shippingZone, paymentMethod),
    [items, bundleTiers, shipping, shippingZone, paymentMethod]
  );

  if (!isOpen) return null;

  const handleClose = () => {
    if (step === "success") {
      setStep("bag");
      setPlacedOrder(null);
    }
    setError(null);
    onClose();
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!customerName.trim() || !customerPhone.trim() || !deliveryAddress.trim()) {
      setError("Please fill in your name, phone number, and delivery address.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/lighter/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          district,
          shippingZone,
          deliveryAddress,
          paymentMethod,
          bkashTrxId: paymentMethod === "bkash" ? bkashTrxId : undefined,
          notes,
          items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || "Could not place order. Please review your bag.");
      } else {
        setPlacedOrder(data.order);
        onClearBag();
        setCustomerName("");
        setCustomerPhone("");
        setDeliveryAddress("");
        setBkashTrxId("");
        setNotes("");
        setStep("success");
      }
    } catch {
      setError("Network error while submitting your order.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-[#171512]/50 backdrop-blur-xs" onClick={handleClose} />
      <aside className="relative z-10 w-full max-w-md h-full bg-[#FFFFFF] border-l border-[#E4DDD0] text-[#171512] flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#E6DFD3] flex items-center justify-between bg-[#FAF8F4]">
          <div>
            <p
              className="text-[10px] uppercase tracking-[0.26em] font-semibold"
              style={{ color: accentColor }}
            >
              {step === "bag"
                ? "Your Selection"
                : step === "checkout"
                  ? "Doorstep Delivery"
                  : "Order Confirmed"}
            </p>
            <h2
              className="text-2xl font-bold tracking-[-0.025em] mt-0.5 text-[#111011]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {step === "bag"
                ? `Shopping Bag (${calc.itemCount})`
                : step === "checkout"
                  ? "Complete Order"
                  : "Thank You"}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-2 text-[#7A7163] hover:text-[#171512] transition"
            aria-label="Close shopping bag"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic Bundle Progress Bar */}
        {step !== "success" && items.length > 0 && (
          <div className="px-6 py-3 bg-[#F3EFE6] border-b border-[#E4DDD0] text-[11px] flex items-center justify-between gap-3">
            <span className="text-[#4F473C]">
              {calc.nextPerkText
                ? calc.nextPerkText
                : `Maximum tier unlocked · ৳${bundleTiers.tier4Discount} OFF + Free Delivery`}
            </span>
            {calc.isFreeDelivery && (
              <span
                className="text-[10px] uppercase tracking-[0.16em] font-semibold shrink-0"
                style={{ color: accentColor }}
              >
                Free Ship
              </span>
            )}
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {step === "success" && placedOrder ? (
            <div className="py-8 text-center space-y-5">
              <div
                className="w-14 h-14 mx-auto flex items-center justify-center border"
                style={{ borderColor: accentColor, color: accentColor }}
              >
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#7A7163]">
                  Reference Number
                </p>
                <p className="font-mono text-lg font-bold tracking-wider" style={{ color: accentColor }}>
                  {placedOrder.orderNumber}
                </p>
                <p className="text-xs text-[#5F574B] max-w-xs mx-auto leading-relaxed pt-2">
                  Your order has been logged into our dispatch desk. Our team will confirm on{" "}
                  <span className="text-[#171512] font-semibold">{placedOrder.customerPhone}</span>{" "}
                  before shipping.
                </p>
              </div>
              <div className="border-y border-[#E6DFD3] py-4 space-y-2 text-xs text-left">
                <div className="flex justify-between">
                  <span className="text-[#7A7163]">Payment</span>
                  <span className="uppercase font-medium text-[#171512]">
                    {placedOrder.paymentMethod === "bkash" ? "bKash" : "Cash on Delivery"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7A7163]">District</span>
                  <span className="text-[#171512]">{placedOrder.district}</span>
                </div>
                <div className="flex justify-between font-semibold pt-2 border-t border-[#ECE6DB]">
                  <span>Total Payable</span>
                  <span className="tabular-nums" style={{ color: accentColor }}>
                    ৳{placedOrder.total.toLocaleString()}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFFFFF]"
                style={{ backgroundColor: "#171512" }}
              >
                Continue Browsing
              </button>
            </div>
          ) : step === "bag" ? (
            items.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <p
                  className="text-2xl text-[#171512]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Your bag is empty
                </p>
                <p className="text-xs text-[#7A7163] max-w-[230px] mx-auto leading-relaxed">
                  Add {bundleTiers.freeDeliveryMinQty} or more pieces to unlock complimentary
                  nationwide delivery.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.productId}
                    className="flex gap-3.5 pb-4 border-b border-[#ECE6DB]"
                  >
                    <div className="w-16 aspect-[3/4] bg-[#14120F] overflow-hidden shrink-0 border border-[#E4DDD0]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <p
                          className="text-[10px] uppercase tracking-[0.2em] font-semibold"
                          style={{ color: accentColor }}
                        >
                          {item.brand}
                        </p>
                        <p className="text-xs font-medium text-[#171512] leading-snug mt-0.5 line-clamp-2">
                          {item.name}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center border border-[#D8D0C2] bg-[#FAF8F4]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, -1)}
                            className="p-1.5 text-[#635B4F] hover:text-[#171512]"
                            aria-label="Decrease"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-[11px] font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, 1)}
                            className="p-1.5 text-[#635B4F] hover:text-[#171512]"
                            aria-label="Increase"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-semibold tabular-nums text-[#171512]">
                            ৳{(item.price * item.quantity).toLocaleString()}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemove(item.productId)}
                            className="text-[#958B7B] hover:text-red-600 transition"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            <form id="lighter-checkout-form" onSubmit={handleSubmitOrder} className="space-y-4 text-xs">
              {error && (
                <div className="p-3 border border-red-200 bg-red-50 text-red-700 text-xs">
                  {error}
                </div>
              )}

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#7A7163] font-semibold block mb-1.5">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Tariqul Hasan"
                  className="w-full bg-[#FAF9F7] border border-[#DFD8DC] px-3 py-2.5 text-xs text-[#161416] focus:outline-none focus:border-[#A4004F]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#7A7163] font-semibold block mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="017XX-XXXXXX"
                    className="w-full bg-[#FAF9F7] border border-[#DFD8DC] px-3 py-2.5 text-xs text-[#161416] focus:outline-none focus:border-[#A4004F]"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#7A7163] font-semibold block mb-1.5">
                    District
                  </label>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="Dhaka"
                    className="w-full bg-[#FAF9F7] border border-[#DFD8DC] px-3 py-2.5 text-xs text-[#161416] focus:outline-none focus:border-[#A4004F]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#7A7163] font-semibold block mb-1.5">
                  Delivery Zone
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "inside_dhaka", label: "Inside Dhaka", rate: shipping.insideDhaka },
                    { id: "dhaka_sub", label: "Sub-Area", rate: shipping.dhakaSubArea },
                    { id: "outside_dhaka", label: "Outside", rate: shipping.outsideDhaka },
                  ].map((z) => {
                    const active = shippingZone === z.id;
                    return (
                      <button
                        key={z.id}
                        type="button"
                        onClick={() => setShippingZone(z.id as LighterShippingZone)}
                        className="p-2 border text-center transition"
                        style={{
                          borderColor: active ? accentColor : "#DCD4C6",
                          backgroundColor: active ? `${accentColor}12` : "#FAF8F4",
                        }}
                      >
                        <span className="block text-[10px] font-semibold text-[#171512]">
                          {z.label}
                        </span>
                        <span className="block text-[10px] text-[#7A7163] tabular-nums mt-0.5">
                          {calc.isFreeDelivery ? "Free" : `৳${z.rate}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#7A7163] font-semibold block mb-1.5">
                  Full Delivery Address *
                </label>
                <textarea
                  required
                  rows={2}
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="House, road, area / police station"
                  className="w-full bg-[#FAF9F7] border border-[#DFD8DC] px-3 py-2 text-xs text-[#161416] focus:outline-none focus:border-[#A4004F] resize-none"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#7A7163] font-semibold block mb-1.5">
                  Payment Method
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cod")}
                    className="p-2.5 border text-left transition"
                    style={{
                      borderColor: paymentMethod === "cod" ? accentColor : "#DCD4C6",
                      backgroundColor: paymentMethod === "cod" ? `${accentColor}12` : "#FAF8F4",
                    }}
                  >
                    <span className="block font-semibold text-[#171512]">Cash on Delivery</span>
                    <span className="block text-[10px] text-[#7A7163] mt-0.5">Inspect open-box</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("bkash")}
                    className="p-2.5 border text-left transition"
                    style={{
                      borderColor: paymentMethod === "bkash" ? accentColor : "#DCD4C6",
                      backgroundColor: paymentMethod === "bkash" ? `${accentColor}12` : "#FAF8F4",
                    }}
                  >
                    <span className="block font-semibold text-[#171512]">
                      bKash ({bundleTiers.bkashDiscountPercent}% Off)
                    </span>
                    <span className="block text-[10px] text-[#7A7163] mt-0.5">Instant discount</span>
                  </button>
                </div>
              </div>

              {paymentMethod === "bkash" && (
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#7A7163] font-semibold block mb-1.5">
                    bKash TrxID (Optional — or pay on call)
                  </label>
                  <input
                    type="text"
                    value={bkashTrxId}
                    onChange={(e) => setBkashTrxId(e.target.value)}
                    placeholder={`Send to ${hotline}`}
                    className="w-full bg-[#FAF9F7] border border-[#DFD8DC] px-3 py-2 text-xs text-[#161416] font-mono focus:outline-none focus:border-[#A4004F]"
                  />
                </div>
              )}

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#7A7163] font-semibold block mb-1.5">
                  Gift / Delivery Note
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional gift message or call timing"
                  className="w-full bg-[#FAF9F7] border border-[#DFD8DC] px-3 py-2 text-xs text-[#161416] focus:outline-none focus:border-[#A4004F]"
                />
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer Totals & CTAs */}
        {step !== "success" && items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E4DDD0] bg-[#FAF8F4] space-y-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#6B6255]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#171512] font-medium">
                  ৳{calc.subtotal.toLocaleString()}
                </span>
              </div>
              {calc.bundleDiscount > 0 && (
                <div className="flex justify-between font-medium" style={{ color: accentColor }}>
                  <span>{calc.bundleLabel}</span>
                  <span className="tabular-nums">-৳{calc.bundleDiscount.toLocaleString()}</span>
                </div>
              )}
              {calc.bkashDiscount > 0 && (
                <div className="flex justify-between font-medium" style={{ color: accentColor }}>
                  <span>bKash {bundleTiers.bkashDiscountPercent}% Discount</span>
                  <span className="tabular-nums">-৳{calc.bkashDiscount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6B6255]">
                <span>Delivery</span>
                <span className="tabular-nums font-medium">
                  {calc.isFreeDelivery ? (
                    <span style={{ color: accentColor }}>Free</span>
                  ) : (
                    `৳${calc.shippingCharge}`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-sm font-semibold pt-2.5 border-t border-[#E4DDD0]">
                <span>Total</span>
                <span className="tabular-nums" style={{ color: accentColor }}>
                  ৳{calc.total.toLocaleString()}
                </span>
              </div>
            </div>

            {step === "bag" ? (
              <button
                type="button"
                onClick={() => setStep("checkout")}
                className="ember-btn-sheen w-full py-3.5 px-4 flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFFFFF] transition hover:bg-[#A4004F]"
                style={{ backgroundColor: "#171512" }}
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep("bag")}
                  className="px-4 py-3.5 border border-[#D8D0C2] bg-white text-[#5F574B] hover:text-[#171512] flex items-center gap-1 text-[11px] uppercase tracking-[0.16em]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="submit"
                  form="lighter-checkout-form"
                  disabled={submitting}
                  className="ember-btn-sheen flex-1 py-3.5 px-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFFFFF] transition hover:opacity-90 disabled:opacity-50"
                  style={{ backgroundColor: accentColor }}
                >
                  {submitting ? "Placing Order..." : `Confirm Order · ৳${calc.total.toLocaleString()}`}
                </button>
              </div>
            )}

            <p className="text-[10px] text-[#7A7163] flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3 h-3" style={{ color: accentColor }} />
              Open-box Cash on Delivery inspection across 64 districts
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}

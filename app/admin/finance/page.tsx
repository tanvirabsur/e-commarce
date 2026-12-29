"use client";

import { useState, useEffect, useCallback } from "react";
import { ShieldCheck, Download, RefreshCw, Wallet } from "lucide-react";
import type { LighterOrder } from "@/lib/lighter-types";

export default function AdminFinancePage() {
  const [orders, setOrders] = useState<LighterOrder[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/lighter/admin", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setOrders(data.orders || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const activeOrders = orders.filter((o) => o.status !== "cancelled");
  const grossSales = activeOrders.reduce((s, o) => s + o.subtotal, 0);
  const totalDiscounts = activeOrders.reduce((s, o) => s + o.bundleDiscount + o.bkashDiscount, 0);
  const totalShipping = activeOrders.reduce((s, o) => s + o.shippingCharge, 0);
  const netRevenue = activeOrders.reduce((s, o) => s + o.total, 0);
  const pendingCod = activeOrders
    .filter((o) => o.paymentMethod === "cod" && o.status !== "delivered")
    .reduce((s, o) => s + o.total, 0);
  const deliveredRevenue = activeOrders
    .filter((o) => o.status === "delivered")
    .reduce((s, o) => s + o.total, 0);

  const exportCsv = () => {
    const headers = [
      "Date",
      "Order #",
      "Customer",
      "Payment",
      "Status",
      "Subtotal",
      "Discounts",
      "Shipping",
      "Total",
    ];
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = orders.map((o) => [
      new Date(o.createdAt).toLocaleString(),
      o.orderNumber,
      o.customerName,
      o.paymentMethod.toUpperCase(),
      o.status,
      o.subtotal,
      o.bundleDiscount + o.bkashDiscount,
      o.shippingCharge,
      o.total,
    ]);
    const csv = [headers.map(esc).join(","), ...rows.map((r) => r.map(esc).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `elyqor-ledger-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#0F2F2A] tracking-tight">
            Financial Ledger (Real Orders)
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Live revenue, discounts, shipping, and pending COD calculated directly from real customer orders.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadData}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E6EFE2] text-xs font-medium text-[#0F2F2A] hover:bg-[#FAFCF9]"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#2F6F4E] ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={exportCsv}
            disabled={orders.length === 0}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2F6F4E] hover:bg-[#0F2F2A] text-white text-xs font-bold transition disabled:opacity-40"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Real KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-md border border-[#E6EFE2] shadow-xs">
          <span className="text-xs font-medium text-slate-500">Net Order Value</span>
          <div className="text-2xl font-bold text-[#0F2F2A] mt-2 tabular-nums">
            {netRevenue.toLocaleString()} Tk
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            Gross {grossSales.toLocaleString()} Tk · Ship {totalShipping.toLocaleString()} Tk
          </p>
        </div>

        <div className="bg-white p-5 rounded-md border border-[#E6EFE2] shadow-xs">
          <span className="text-xs font-medium text-slate-500">Pending In-Transit COD</span>
          <div className="text-2xl font-bold text-amber-600 mt-2 tabular-nums">
            {pendingCod.toLocaleString()} Tk
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Not yet marked delivered</p>
        </div>

        <div className="bg-white p-5 rounded-md border border-[#E6EFE2] shadow-xs">
          <span className="text-xs font-medium text-slate-500">Delivered Revenue</span>
          <div className="text-2xl font-bold text-[#2F6F4E] mt-2 tabular-nums">
            {deliveredRevenue.toLocaleString()} Tk
          </div>
          <p className="text-[11px] text-[#2F6F4E] font-medium mt-1">Completed orders</p>
        </div>

        <div className="bg-white p-5 rounded-md border border-[#E6EFE2] shadow-xs">
          <span className="text-xs font-medium text-slate-500">Total Discounts Given</span>
          <div className="text-2xl font-bold text-[#0F2F2A] mt-2 tabular-nums">
            {totalDiscounts.toLocaleString()} Tk
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Bundle & bKash savings</p>
        </div>
      </div>

      {/* Real Order Ledger Table */}
      <div className="bg-white p-5 rounded-md border border-[#E6EFE2] space-y-4 shadow-xs">
        <div className="flex items-center justify-between pb-2 border-b border-[#E6EFE2]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#2F6F4E]" />
            <h2 className="font-bold text-[#0F2F2A] text-sm">Order Financial Entries</h2>
          </div>
          <span className="text-[11px] text-slate-400 font-mono">{orders.length} records</span>
        </div>

        {loading ? (
          <p className="py-10 text-center text-xs text-slate-400">Loading ledger...</p>
        ) : orders.length === 0 ? (
          <div className="py-14 text-center space-y-2 border border-dashed border-[#DCE7D8] rounded-lg bg-[#FAFCF9]">
            <Wallet className="w-7 h-7 mx-auto text-slate-300" />
            <p className="text-sm font-bold text-[#0F2F2A]">No ledger entries yet</p>
            <p className="text-xs text-slate-500">
              Every real order placed on /lighter will automatically appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#E6EFE2] text-slate-400 text-[10px] uppercase tracking-wider">
                  <th className="py-2.5 px-2 font-bold">Date</th>
                  <th className="py-2.5 px-2 font-bold">Order #</th>
                  <th className="py-2.5 px-2 font-bold">Customer</th>
                  <th className="py-2.5 px-2 font-bold">Method</th>
                  <th className="py-2.5 px-2 font-bold">Status</th>
                  <th className="py-2.5 px-2 font-bold text-right">Subtotal</th>
                  <th className="py-2.5 px-2 font-bold text-right">Discount</th>
                  <th className="py-2.5 px-2 font-bold text-right">Shipping</th>
                  <th className="py-2.5 px-2 font-bold text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6EFE2]">
                {orders.map((o) => (
                  <tr key={o.id} className="hover:bg-[#FAFCF9]">
                    <td className="py-3 px-2 text-slate-500 whitespace-nowrap">
                      {new Date(o.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-2 font-mono font-bold text-[#0F2F2A]">
                      {o.orderNumber}
                    </td>
                    <td className="py-3 px-2 text-slate-700">{o.customerName}</td>
                    <td className="py-3 px-2 uppercase text-[11px] font-semibold">
                      {o.paymentMethod}
                    </td>
                    <td className="py-3 px-2 capitalize text-[11px]">{o.status}</td>
                    <td className="py-3 px-2 text-right tabular-nums">
                      {o.subtotal.toLocaleString()}
                    </td>
                    <td className="py-3 px-2 text-right tabular-nums text-amber-700">
                      -{o.bundleDiscount + o.bkashDiscount}
                    </td>
                    <td className="py-3 px-2 text-right tabular-nums">{o.shippingCharge}</td>
                    <td className="py-3 px-2 text-right font-bold tabular-nums text-[#2F6F4E]">
                      {o.total.toLocaleString()} Tk
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

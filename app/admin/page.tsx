"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Flame,
  Package,
  ShoppingBag,
  AlertTriangle,
  ExternalLink,
  RefreshCw,
  ShieldCheck,
  ArrowUpRight,
  Wallet,
  Clock,
} from "lucide-react";
import type { LighterOrder, LighterOrderStatus, LighterProduct } from "@/lib/lighter-types";

interface AdminStats {
  totalRevenue: number;
  totalOrders: number;
  pendingOrders: number;
  activeProducts: number;
  totalProducts: number;
  lowStockCount: number;
}

const STATUS_BADGE: Record<LighterOrderStatus, string> = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  confirmed: "bg-blue-50 text-blue-700 border-blue-200",
  packed: "bg-indigo-50 text-indigo-700 border-indigo-200",
  shipped: "bg-[#F1F7ED] text-[#2F6F4E] border-[#2F6F4E]/25",
  delivered: "bg-emerald-50 text-emerald-800 border-emerald-200",
  cancelled: "bg-red-50 text-red-600 border-red-200",
};

const STATUS_ORDER: LighterOrderStatus[] = [
  "pending",
  "confirmed",
  "packed",
  "shipped",
  "delivered",
  "cancelled",
];

export default function AdminDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<AdminStats>({
    totalRevenue: 0,
    totalOrders: 0,
    pendingOrders: 0,
    activeProducts: 0,
    totalProducts: 0,
    lowStockCount: 0,
  });
  const [orders, setOrders] = useState<LighterOrder[]>([]);
  const [products, setProducts] = useState<LighterProduct[]>([]);

  const loadLive = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/lighter/admin", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setOrders(data.orders || []);
      setProducts(data.products || []);
      if (data.stats) setStats(data.stats);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLive();
  }, [loadLive]);

  const codTotal = orders
    .filter((o) => o.paymentMethod === "cod" && o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0);
  const bkashTotal = orders
    .filter((o) => o.paymentMethod === "bkash" && o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0);
  const totalOrdersCount = orders.length;

  const lowStockProducts = products.filter((p) => p.isActive && p.stock <= 10);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#0F2F2A] tracking-tight">
            Live Operations Dashboard
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time data only — synced directly with your store orders, inventory, Telegram & Google Sheets.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={loadLive}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E6EFE2] text-xs font-medium text-[#0F2F2A] hover:bg-[#FAFCF9] transition shadow-xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#2F6F4E] ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>

          <Link
            href="/admin/lighter"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#2F6F4E] hover:bg-[#0F2F2A] text-white text-xs font-bold transition shadow-xs"
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Manage Lighter Store</span>
          </Link>

          <Link
            href="/lighter"
            target="_blank"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E6EFE2] text-xs font-semibold text-[#0F2F2A] hover:border-[#2F6F4E] transition shadow-xs"
          >
            <span>Open /lighter</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </Link>
        </div>
      </div>

      {/* Live KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E6EFE2] rounded-md p-5 shadow-xs space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium">Total Live Revenue</span>
            <Wallet className="w-4 h-4 text-[#2F6F4E]" />
          </div>
          <p className="text-2xl font-bold text-[#0F2F2A] tabular-nums">
            {stats.totalRevenue.toLocaleString()} Tk
          </p>
          <p className="text-[11px] text-slate-400">Excludes cancelled orders</p>
        </div>

        <div className="bg-white border border-[#E6EFE2] rounded-md p-5 shadow-xs space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium">Total Orders</span>
            <ShoppingBag className="w-4 h-4 text-[#2F6F4E]" />
          </div>
          <p className="text-2xl font-bold text-[#0F2F2A] tabular-nums">{stats.totalOrders}</p>
          <p className="text-[11px] text-amber-600 font-semibold flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {stats.pendingOrders} pending confirmation
          </p>
        </div>

        <div className="bg-white border border-[#E6EFE2] rounded-md p-5 shadow-xs space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium">Active Products</span>
            <Package className="w-4 h-4 text-[#2F6F4E]" />
          </div>
          <p className="text-2xl font-bold text-[#0F2F2A] tabular-nums">
            {stats.activeProducts}
            <span className="text-sm text-slate-400 font-medium"> / {stats.totalProducts}</span>
          </p>
          <p className="text-[11px] text-slate-400">Published on /lighter</p>
        </div>

        <div className="bg-white border border-[#E6EFE2] rounded-md p-5 shadow-xs space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium">Low Stock Alerts</span>
            <AlertTriangle
              className={`w-4 h-4 ${stats.lowStockCount > 0 ? "text-amber-500" : "text-[#2F6F4E]"}`}
            />
          </div>
          <p
            className={`text-2xl font-bold tabular-nums ${
              stats.lowStockCount > 0 ? "text-amber-600" : "text-[#2F6F4E]"
            }`}
          >
            {stats.lowStockCount}
          </p>
          <p className="text-[11px] text-slate-400">10 units or fewer remaining</p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Recent Real Orders */}
        <div className="lg:col-span-8 bg-white border border-[#E6EFE2] rounded-md p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E6EFE2]">
            <h2 className="text-sm font-bold text-[#0F2F2A]">Recent Orders</h2>
            <Link
              href="/admin/lighter"
              className="text-xs font-bold text-[#2F6F4E] hover:underline inline-flex items-center gap-1"
            >
              Open Full Orders <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loading ? (
            <p className="py-12 text-center text-xs text-slate-400">Loading real orders...</p>
          ) : orders.length === 0 ? (
            <div className="py-14 text-center space-y-2 border border-dashed border-[#DCE7D8] rounded-lg bg-[#FAFCF9]">
              <ShoppingBag className="w-7 h-7 mx-auto text-slate-300" />
              <p className="text-sm font-bold text-[#0F2F2A]">No orders yet</p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Real customer orders placed on <span className="font-mono">/lighter</span> will
                appear here instantly, trigger a Telegram alert, and save to Google Sheets.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#E6EFE2]">
              {orders.slice(0, 8).map((order) => (
                <div
                  key={order.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {order.items[0]?.imageUrl && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={order.items[0].imageUrl}
                        alt={order.items[0].name}
                        className="w-10 h-12 rounded object-cover border border-[#E6EFE2] bg-[#121011] shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="font-bold text-[#0F2F2A] truncate">
                        {order.customerName}{" "}
                        <span className="font-mono text-[10px] text-slate-400 font-normal ml-1">
                          {order.orderNumber}
                        </span>
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {order.customerPhone} · {order.district} · {order.itemCount} item(s) ·{" "}
                        {order.paymentMethod.toUpperCase()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-bold tabular-nums text-[#0F2F2A]">
                      {order.total.toLocaleString()} Tk
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded border text-[10px] font-bold uppercase ${STATUS_BADGE[order.status]}`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Live Status & Payment Breakdown */}
        <div className="lg:col-span-4 space-y-5">
          {/* Payment Channels */}
          <div className="bg-white border border-[#E6EFE2] rounded-md p-5 shadow-xs space-y-3">
            <h2 className="text-sm font-bold text-[#0F2F2A] pb-2 border-b border-[#E6EFE2]">
              Payment Split (Real)
            </h2>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-[#FAFCF9] border border-[#E6EFE2]">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">
                  Cash on Delivery
                </span>
                <span className="text-base font-bold text-[#0F2F2A] tabular-nums mt-1 block">
                  {codTotal.toLocaleString()} Tk
                </span>
              </div>
              <div className="p-3 rounded-lg bg-[#F1F7ED] border border-[#2F6F4E]/20">
                <span className="text-[10px] font-bold uppercase text-[#2F6F4E] block">bKash</span>
                <span className="text-base font-bold text-[#2F6F4E] tabular-nums mt-1 block">
                  {bkashTotal.toLocaleString()} Tk
                </span>
              </div>
            </div>
          </div>

          {/* Order Status Distribution */}
          <div className="bg-white border border-[#E6EFE2] rounded-md p-5 shadow-xs space-y-3">
            <h2 className="text-sm font-bold text-[#0F2F2A] pb-2 border-b border-[#E6EFE2]">
              Fulfillment Status
            </h2>
            <div className="space-y-2.5 text-xs">
              {STATUS_ORDER.map((st) => {
                const count = orders.filter((o) => o.status === st).length;
                const pct = totalOrdersCount > 0 ? Math.round((count / totalOrdersCount) * 100) : 0;
                return (
                  <div key={st} className="space-y-1">
                    <div className="flex justify-between capitalize">
                      <span className="text-slate-600 font-medium">{st}</span>
                      <span className="font-mono font-bold text-[#0F2F2A]">{count}</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#F1F7ED] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#2F6F4E] rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Low Stock & Shortcuts */}
          <div className="bg-white border border-[#E6EFE2] rounded-md p-5 shadow-xs space-y-3 text-xs">
            <h2 className="text-sm font-bold text-[#0F2F2A] pb-2 border-b border-[#E6EFE2]">
              Low Stock Watchlist
            </h2>
            {lowStockProducts.length === 0 ? (
              <p className="text-slate-400">All active lighters have healthy stock (&gt;10).</p>
            ) : (
              <div className="space-y-2">
                {lowStockProducts.slice(0, 5).map((p) => (
                  <div key={p.id} className="flex items-center justify-between gap-2">
                    <span className="text-slate-700 truncate font-medium">{p.name}</span>
                    <span className="font-mono font-bold text-amber-600 shrink-0">
                      {p.stock} left
                    </span>
                  </div>
                ))}
              </div>
            )}
            <Link
              href="/admin/security"
              className="mt-2 pt-3 border-t border-[#E6EFE2] flex items-center justify-between text-[#2F6F4E] font-bold hover:underline"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                Telegram & Google Sheets
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Flame,
  ExternalLink,
  Save,
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
  Package,
  ShoppingBag,
  Sparkles,
  RefreshCw,
  X,
  Star,
  LayoutDashboard,
  Palette,
  Truck,
  Tag,
  Download,
  Phone,
  Send,
  FileSpreadsheet,
  Printer,
  MessageCircle,
  Search,
} from "lucide-react";
import { LIGHTER_CATEGORIES, LIGHTER_IMAGE_PRESETS } from "@/lib/lighter-defaults";
import type {
  LighterCategory,
  LighterOrder,
  LighterOrderStatus,
  LighterProduct,
  LighterReview,
  LighterStoreConfig,
} from "@/lib/lighter-types";

type AdminTab = "overview" | "design" | "catalog" | "orders" | "settings";

interface AdminStats {
  totalRevenue: number;
  totalOrders: number;
  pendingOrders: number;
  activeProducts: number;
  totalProducts: number;
  lowStockCount: number;
}

const ORDER_STATUSES: LighterOrderStatus[] = [
  "pending",
  "confirmed",
  "packed",
  "shipped",
  "delivered",
  "cancelled",
];

const STATUS_BADGE: Record<LighterOrderStatus, string> = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  confirmed: "bg-blue-50 text-blue-700 border-blue-200",
  packed: "bg-indigo-50 text-indigo-700 border-indigo-200",
  shipped: "bg-[#F1F7ED] text-[#2F6F4E] border-[#2F6F4E]/25",
  delivered: "bg-emerald-50 text-emerald-800 border-emerald-200",
  cancelled: "bg-red-50 text-red-600 border-red-200",
};

const EMPTY_PRODUCT_FORM = {
  name: "",
  brand: "ZORRO",
  category: "Brass & Oil" as LighterCategory,
  finish: "Antique Brushed Brass",
  fuelType: "Refillable Oil / Kerosene",
  dimensions: "57 × 38 × 13 mm",
  weight: "68 g",
  price: 1590,
  compareAtPrice: 1990,
  stock: 15,
  sku: "",
  badge: "New",
  description: "",
  featuresText:
    "Heavy solid brass casing\nWindproof perforated chimney\nIncludes presentation box",
  imageUrl: "/lighter/prod-zodiac-brass.jpg",
  isFeatured: false,
  isActive: true,
};

export default function AdminLighterPage() {
  const [tab, setTab] = useState<AdminTab>("overview");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [config, setConfig] = useState<LighterStoreConfig | null>(null);
  const [products, setProducts] = useState<LighterProduct[]>([]);
  const [orders, setOrders] = useState<LighterOrder[]>([]);
  const [reviews, setReviews] = useState<LighterReview[]>([]);
  const [stats, setStats] = useState<AdminStats | null>(null);

  // Catalog filters & modal
  const [catalogSearch, setCatalogSearch] = useState("");
  const [catalogFilter, setCatalogFilter] = useState("All");
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT_FORM);

  // Orders filter
  const [orderFilter, setOrderFilter] = useState<string>("all");
  const [orderSearch, setOrderSearch] = useState("");

  // New review form
  const [reviewForm, setReviewForm] = useState({
    name: "",
    city: "Dhaka",
    productName: "",
    rating: 5,
    comment: "",
  });

  const notify = (msg: string) => {
    setErrorMsg(null);
    setNotice(msg);
    window.setTimeout(() => setNotice(null), 3500);
  };

  const fail = (msg: string) => {
    setNotice(null);
    setErrorMsg(msg);
    window.setTimeout(() => setErrorMsg(null), 4500);
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/lighter/admin", { cache: "no-store" });
      const data = await res.json();
      setConfig(data.config);
      setProducts(data.products || []);
      setOrders(data.orders || []);
      setReviews(data.reviews || []);
      setStats(data.stats || null);
    } catch {
      fail("Could not load sub-store data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const saveConfig = async (patch?: Partial<LighterStoreConfig>) => {
    if (!config) return;
    setSaving(true);
    try {
      const payload = patch ? { ...config, ...patch } : config;
      const res = await fetch("/api/lighter/config", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        fail(data.error || "Failed to save configuration.");
      } else {
        setConfig(data.config);
        notify("Sub-store changes saved and live on /lighter.");
      }
    } catch {
      fail("Network error while saving settings.");
    } finally {
      setSaving(false);
    }
  };

  const openAddProduct = () => {
    setEditingProductId(null);
    setProductForm({
      ...EMPTY_PRODUCT_FORM,
      sku: `EMB-${Math.floor(1000 + Math.random() * 9000)}`,
    });
    setProductModalOpen(true);
  };

  const openEditProduct = (p: LighterProduct) => {
    setEditingProductId(p.id);
    setProductForm({
      name: p.name,
      brand: p.brand,
      category: p.category,
      finish: p.finish,
      fuelType: p.fuelType,
      dimensions: p.dimensions,
      weight: p.weight,
      price: p.price,
      compareAtPrice: p.compareAtPrice || 0,
      stock: p.stock,
      sku: p.sku,
      badge: p.badge || "",
      description: p.description,
      featuresText: p.features.join("\n"),
      imageUrl: p.imageUrl,
      isFeatured: p.isFeatured,
      isActive: p.isActive,
    });
    setProductModalOpen(true);
  };

  const submitProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...productForm,
        price: Number(productForm.price),
        compareAtPrice: productForm.compareAtPrice ? Number(productForm.compareAtPrice) : null,
        stock: Number(productForm.stock),
        features: productForm.featuresText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
      };

      const url = editingProductId
        ? `/api/lighter/products/${editingProductId}`
        : "/api/lighter/products";
      const method = editingProductId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        fail(data.error || "Failed to save product.");
      } else {
        setProductModalOpen(false);
        await loadData();
        notify(editingProductId ? "Lighter updated." : "New lighter published to /lighter.");
      }
    } catch {
      fail("Network error saving product.");
    } finally {
      setSaving(false);
    }
  };

  const toggleProductActive = async (p: LighterProduct) => {
    const res = await fetch(`/api/lighter/products/${p.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !p.isActive }),
    });
    if (res.ok) {
      await loadData();
      notify(`${p.name.slice(0, 28)} is now ${!p.isActive ? "visible" : "hidden"}.`);
    }
  };

  const deleteProduct = async (p: LighterProduct) => {
    if (!window.confirm(`Delete "${p.name}" permanently from the lighter sub-store?`)) return;
    const res = await fetch(`/api/lighter/products/${p.id}`, { method: "DELETE" });
    if (res.ok) {
      await loadData();
      notify("Lighter removed from catalog.");
    }
  };

  const updateOrder = async (
    orderId: string,
    patch: {
      status?: LighterOrderStatus;
      courierProvider?: string;
      trackingNumber?: string;
      adminNote?: string;
    }
  ) => {
    const res = await fetch(`/api/lighter/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      await loadData();
      notify("Order updated.");
    } else {
      fail("Could not update order.");
    }
  };

  const syncOrder = async (orderId: string, target: "telegram" | "sheets" | "both") => {
    const res = await fetch(`/api/lighter/orders/${orderId}/sync`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ target }),
    });
    const data = await res.json();
    await loadData();
    if (!res.ok || !data.success) {
      fail(data.error || "Sync failed.");
      return;
    }
    if (target === "telegram") {
      data.result?.telegram?.sent
        ? notify("Order alert sent to Telegram.")
        : fail(data.result?.telegram?.error || "Telegram failed.");
    } else if (target === "sheets") {
      data.result?.sheets?.synced
        ? notify("Order row synced to Google Sheets.")
        : fail(data.result?.sheets?.error || "Sheets sync failed.");
    }
  };

  const deleteOrder = async (order: LighterOrder) => {
    if (!window.confirm(`Delete order ${order.orderNumber} permanently?`)) return;
    const res = await fetch(`/api/lighter/orders/${order.id}`, { method: "DELETE" });
    if (res.ok) {
      await loadData();
      notify(`Order ${order.orderNumber} deleted.`);
    } else {
      fail("Could not delete order.");
    }
  };

  const exportOrdersCsv = () => {
    const headers = [
      "Order #",
      "Date",
      "Status",
      "Customer",
      "Phone",
      "District",
      "Address",
      "Payment",
      "TrxID",
      "Items",
      "Product URLs",
      "Subtotal",
      "Discount",
      "Shipping",
      "Total",
      "Courier",
      "Tracking",
      "Customer Note",
      "Admin Note",
    ];
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = orders.map((o) => [
      o.orderNumber,
      new Date(o.createdAt).toLocaleString(),
      o.status,
      o.customerName,
      o.customerPhone,
      o.district,
      o.deliveryAddress,
      o.paymentMethod.toUpperCase(),
      o.bkashTrxId || "",
      o.items.map((i) => `${i.quantity}x ${i.name}`).join(" | "),
      o.items.map((i) => i.productUrl || `/lighter/products/${i.slug || ""}`).join(" | "),
      o.subtotal,
      o.bundleDiscount + o.bkashDiscount,
      o.shippingCharge,
      o.total,
      o.courierProvider || "",
      o.trackingNumber || "",
      o.notes || "",
      o.adminNote || "",
    ]);
    const csv = [headers.map(esc).join(","), ...rows.map((r) => r.map(esc).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ember-lighter-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const addReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewForm.name || !reviewForm.comment) return;
    const res = await fetch("/api/lighter/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reviewForm),
    });
    if (res.ok) {
      setReviewForm({ name: "", city: "Dhaka", productName: "", rating: 5, comment: "" });
      await loadData();
      notify("Review added to storefront.");
    }
  };

  const toggleReview = async (r: LighterReview) => {
    const res = await fetch(`/api/lighter/reviews/${r.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isVisible: !r.isVisible }),
    });
    if (res.ok) await loadData();
  };

  const deleteReview = async (id: string) => {
    const res = await fetch(`/api/lighter/reviews/${id}`, { method: "DELETE" });
    if (res.ok) {
      await loadData();
      notify("Review deleted.");
    }
  };

  if (loading && !config) {
    return (
      <div className="py-20 text-center text-xs text-slate-400">
        Loading Lighter Sub-Store Console...
      </div>
    );
  }

  if (!config) return null;

  const filteredCatalog = products.filter((p) => {
    const catOk = catalogFilter === "All" || p.category === catalogFilter;
    const q = catalogSearch.trim().toLowerCase();
    const qOk =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q);
    return catOk && qOk;
  });

  const filteredOrders = orders.filter((o) => {
    const stOk = orderFilter === "all" || o.status === orderFilter;
    const q = orderSearch.trim().toLowerCase();
    const qOk =
      !q ||
      o.orderNumber.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.customerPhone.toLowerCase().includes(q) ||
      (o.trackingNumber || "").toLowerCase().includes(q) ||
      o.items.some((i) => i.name.toLowerCase().includes(q) || i.sku.toLowerCase().includes(q));
    return stOk && qOk;
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-[#0F2F2A] tracking-tight flex items-center gap-2">
              <Flame className="w-5 h-5 text-[#D9A441]" />
              <span>{config.brandName} Lighter Sub-Store</span>
            </h1>
            <span
              className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
                config.isLive
                  ? "bg-[#F1F7ED] text-[#2F6F4E] border-[#2F6F4E]/25"
                  : "bg-amber-50 text-amber-700 border-amber-200"
              }`}
            >
              {config.isLive ? "Live" : "Maintenance"}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Control hero banner, branding, lighter inventory, orders, promos & shipping for{" "}
            <span className="font-mono text-slate-600">/lighter</span> without touching Elyqor Studio.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={loadData}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E6EFE2] text-xs font-medium text-slate-600 hover:bg-[#FAFCF9] transition shadow-xs"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            onClick={() => saveConfig({ isLive: !config.isLive })}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition shadow-xs ${
              config.isLive
                ? "bg-white border-amber-200 text-amber-700 hover:bg-amber-50"
                : "bg-[#2F6F4E] border-[#2F6F4E] text-white hover:bg-[#0F2F2A]"
            }`}
          >
            <span>{config.isLive ? "Pause Storefront" : "Go Live"}</span>
          </button>

          <Link
            href="/lighter"
            target="_blank"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0F2F2A] hover:bg-[#2F6F4E] text-white text-xs font-bold transition shadow-xs"
          >
            <span>Open /lighter</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Feedback Alerts */}
      {notice && (
        <div className="p-3.5 rounded-lg bg-[#F1F7ED] border border-[#2F6F4E]/30 text-[#2F6F4E] text-xs font-bold flex items-center gap-2 shadow-xs">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}
      {errorMsg && (
        <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center gap-2 shadow-xs">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto bg-white border border-[#E6EFE2] p-1.5 rounded-lg shadow-xs">
        {[
          { id: "overview", label: "Overview", icon: LayoutDashboard },
          { id: "design", label: "Hero & Branding", icon: Palette },
          { id: "catalog", label: `Lighters (${products.length})`, icon: Package },
          { id: "orders", label: `Orders (${orders.length})`, icon: ShoppingBag },
          { id: "settings", label: "Promos, Shipping & Reviews", icon: Tag },
        ].map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as AdminTab)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition ${
                active
                  ? "bg-[#2F6F4E] text-white shadow-xs"
                  : "text-slate-600 hover:bg-[#FAFCF9] hover:text-[#0F2F2A]"
              }`}
            >
              <item.icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {tab === "overview" && stats && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                label: "Sub-Store Revenue",
                value: `৳${stats.totalRevenue.toLocaleString()}`,
                sub: "Excluding cancelled",
                tone: "text-[#0F2F2A]",
              },
              {
                label: "Total Orders",
                value: stats.totalOrders,
                sub: `${stats.pendingOrders} awaiting confirmation`,
                tone: "text-[#2F6F4E]",
              },
              {
                label: "Live Lighters",
                value: `${stats.activeProducts} / ${stats.totalProducts}`,
                sub: "Visible on /lighter",
                tone: "text-[#0F2F2A]",
              },
              {
                label: "Low Stock Alerts",
                value: stats.lowStockCount,
                sub: "10 or fewer remaining",
                tone: stats.lowStockCount > 0 ? "text-amber-600" : "text-[#2F6F4E]",
              },
            ].map((kpi, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E6EFE2] rounded-md p-5 shadow-xs space-y-1.5"
              >
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  {kpi.label}
                </p>
                <p className={`text-2xl font-bold tabular-nums ${kpi.tone}`}>{kpi.value}</p>
                <p className="text-[11px] text-slate-400">{kpi.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Recent Orders */}
            <div className="lg:col-span-7 bg-white border border-[#E6EFE2] rounded-md p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#E6EFE2]">
                <h2 className="text-sm font-bold text-[#0F2F2A]">Recent /lighter Orders</h2>
                <button
                  type="button"
                  onClick={() => setTab("orders")}
                  className="text-xs font-semibold text-[#2F6F4E] hover:underline"
                >
                  Manage All →
                </button>
              </div>
              {orders.length === 0 ? (
                <p className="text-xs text-slate-400 py-6 text-center">No orders yet.</p>
              ) : (
                <div className="divide-y divide-[#E6EFE2]">
                  {orders.slice(0, 5).map((o) => (
                    <div key={o.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                      <div className="min-w-0">
                        <p className="font-bold text-[#0F2F2A]">
                          {o.customerName}{" "}
                          <span className="font-mono text-[10px] font-normal text-slate-400 ml-1">
                            {o.orderNumber}
                          </span>
                        </p>
                        <p className="text-[11px] text-slate-500 truncate">
                          {o.itemCount} item(s) · {o.district} · {o.paymentMethod.toUpperCase()}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-bold tabular-nums text-[#0F2F2A]">
                          ৳{o.total.toLocaleString()}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded border text-[10px] font-bold uppercase ${STATUS_BADGE[o.status]}`}
                        >
                          {o.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Live Hero Card Preview */}
            <div className="lg:col-span-5 bg-white border border-[#E6EFE2] rounded-md p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#E6EFE2]">
                <h2 className="text-sm font-bold text-[#0F2F2A]">Active Hero Banner</h2>
                <button
                  type="button"
                  onClick={() => setTab("design")}
                  className="text-xs font-semibold text-[#2F6F4E] hover:underline"
                >
                  Edit Hero →
                </button>
              </div>
              <div className="relative aspect-[16/9] rounded-md overflow-hidden bg-[#0B0A08] border border-[#E6EFE2]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={config.hero.imageUrl}
                  alt="Hero preview"
                  className="w-full h-full object-cover object-right opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0B0A08]/95 via-[#0B0A08]/60 to-transparent p-4 flex flex-col justify-center">
                  <p
                    className="text-[9px] uppercase tracking-[0.25em] font-semibold"
                    style={{ color: config.accentColor }}
                  >
                    {config.hero.eyebrow}
                  </p>
                  <p className="text-base font-bold text-[#F3EFE6] leading-tight mt-1 whitespace-pre-line max-w-[65%]">
                    {config.hero.headline}
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-slate-500">
                Accent:{" "}
                <span className="inline-flex items-center gap-1 font-mono text-[#0F2F2A]">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block border"
                    style={{ backgroundColor: config.accentColor }}
                  />
                  {config.accentColor}
                </span>{" "}
                · Brand: <strong className="text-[#0F2F2A]">{config.brandName}</strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: HERO & BRANDING */}
      {tab === "design" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 bg-white border border-[#E6EFE2] rounded-md p-6 shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-[#E6EFE2] pb-3">
              <h2 className="text-sm font-bold text-[#0F2F2A]">Identity & Hero Controls</h2>
              <button
                type="button"
                disabled={saving}
                onClick={() => saveConfig()}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2F6F4E] hover:bg-[#0F2F2A] text-white text-xs font-bold transition disabled:opacity-50"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{saving ? "Saving..." : "Save Changes"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="font-semibold text-slate-600 block mb-1">Brand Name</label>
                <input
                  type="text"
                  value={config.brandName}
                  onChange={(e) => setConfig({ ...config, brandName: e.target.value })}
                  className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 focus:outline-none focus:border-[#2F6F4E]"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-600 block mb-1">Subtitle</label>
                <input
                  type="text"
                  value={config.brandSubtitle}
                  onChange={(e) => setConfig({ ...config, brandSubtitle: e.target.value })}
                  className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 focus:outline-none focus:border-[#2F6F4E]"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-600 block mb-1">Accent Gold Hex</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={config.accentColor}
                    onChange={(e) => setConfig({ ...config, accentColor: e.target.value })}
                    className="w-9 h-9 rounded border border-[#E6EFE2] cursor-pointer bg-white p-0.5"
                  />
                  <input
                    type="text"
                    value={config.accentColor}
                    onChange={(e) => setConfig({ ...config, accentColor: e.target.value })}
                    className="flex-1 bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-2.5 py-2 font-mono focus:outline-none focus:border-[#2F6F4E]"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs pt-2 border-t border-[#E6EFE2]">
              <label className="flex items-center justify-between">
                <span className="font-semibold text-slate-600">Top Promo Announcement Bar</span>
                <input
                  type="checkbox"
                  checked={config.announcementEnabled}
                  onChange={(e) => setConfig({ ...config, announcementEnabled: e.target.checked })}
                  className="accent-[#2F6F4E] cursor-pointer"
                />
              </label>
              <input
                type="text"
                value={config.announcementText}
                onChange={(e) => setConfig({ ...config, announcementText: e.target.value })}
                className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 focus:outline-none focus:border-[#2F6F4E]"
              />
            </div>

            <div className="space-y-4 text-xs pt-2 border-t border-[#E6EFE2]">
              <p className="font-bold text-[#0F2F2A] text-xs uppercase tracking-wider">
                Hero Section
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">Eyebrow Label</label>
                  <input
                    type="text"
                    value={config.hero.eyebrow}
                    onChange={(e) =>
                      setConfig({ ...config, hero: { ...config.hero, eyebrow: e.target.value } })
                    }
                    className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 focus:outline-none focus:border-[#2F6F4E]"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">Badge Note</label>
                  <input
                    type="text"
                    value={config.hero.badgeNote}
                    onChange={(e) =>
                      setConfig({ ...config, hero: { ...config.hero, badgeNote: e.target.value } })
                    }
                    className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 focus:outline-none focus:border-[#2F6F4E]"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-600 block mb-1">
                  Hero Headline (new line splits rows)
                </label>
                <textarea
                  rows={2}
                  value={config.hero.headline}
                  onChange={(e) =>
                    setConfig({ ...config, hero: { ...config.hero, headline: e.target.value } })
                  }
                  className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 focus:outline-none focus:border-[#2F6F4E]"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-600 block mb-1">Hero Subheadline</label>
                <textarea
                  rows={2}
                  value={config.hero.subheadline}
                  onChange={(e) =>
                    setConfig({ ...config, hero: { ...config.hero, subheadline: e.target.value } })
                  }
                  className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 focus:outline-none focus:border-[#2F6F4E]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">Primary CTA</label>
                  <input
                    type="text"
                    value={config.hero.ctaPrimaryText}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        hero: { ...config.hero, ctaPrimaryText: e.target.value },
                      })
                    }
                    className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 focus:outline-none focus:border-[#2F6F4E]"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">Secondary CTA</label>
                  <input
                    type="text"
                    value={config.hero.ctaSecondaryText}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        hero: { ...config.hero, ctaSecondaryText: e.target.value },
                      })
                    }
                    className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 focus:outline-none focus:border-[#2F6F4E]"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-600 block mb-1">Hero Image URL</label>
                <input
                  type="text"
                  value={config.hero.imageUrl}
                  onChange={(e) =>
                    setConfig({ ...config, hero: { ...config.hero, imageUrl: e.target.value } })
                  }
                  className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 font-mono text-[11px] focus:outline-none focus:border-[#2F6F4E]"
                />
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {LIGHTER_IMAGE_PRESETS.slice(0, 4).map((preset) => (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() =>
                        setConfig({ ...config, hero: { ...config.hero, imageUrl: preset.url } })
                      }
                      className={`px-2 py-1 text-[10px] rounded border transition ${
                        config.hero.imageUrl === preset.url
                          ? "bg-[#F1F7ED] border-[#2F6F4E] text-[#2F6F4E] font-bold"
                          : "bg-white border-[#E6EFE2] text-slate-600 hover:bg-[#FAFCF9]"
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3 text-xs pt-2 border-t border-[#E6EFE2]">
              <p className="font-bold text-[#0F2F2A] text-xs uppercase tracking-wider">
                Editorial Craft Section
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">Headline</label>
                  <input
                    type="text"
                    value={config.editorial.headline.replace("\n", " ")}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        editorial: { ...config.editorial, headline: e.target.value },
                      })
                    }
                    className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 focus:outline-none focus:border-[#2F6F4E]"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">Image URL</label>
                  <input
                    type="text"
                    value={config.editorial.imageUrl}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        editorial: { ...config.editorial, imageUrl: e.target.value },
                      })
                    }
                    className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 font-mono text-[11px] focus:outline-none focus:border-[#2F6F4E]"
                  />
                </div>
              </div>
              <textarea
                rows={2}
                value={config.editorial.body}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    editorial: { ...config.editorial, body: e.target.value },
                  })
                }
                className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 focus:outline-none focus:border-[#2F6F4E]"
              />
            </div>
          </div>

          {/* Right Live Preview */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-[#E6EFE2] rounded-md p-5 shadow-xs space-y-3 sticky top-20">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0F2F2A] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
                  Live Hero Preview
                </span>
                <span className="text-[10px] text-slate-400">Matches /lighter</span>
              </div>

              <div className="rounded-md overflow-hidden border border-[#242018] bg-[#0B0A08]">
                {config.announcementEnabled && (
                  <div className="py-1.5 px-3 bg-[#12100C] text-[8px] tracking-widest uppercase text-center text-[#E5D9BE] truncate">
                    {config.announcementText}
                  </div>
                )}
                <div className="relative aspect-[16/10]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={config.hero.imageUrl}
                    alt="Preview"
                    className="w-full h-full object-cover object-right"
                  />
                  <div
                    className="absolute inset-0 p-5 flex flex-col justify-center gap-2"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(11,10,8,0.95) 0%, rgba(11,10,8,0.72) 52%, rgba(11,10,8,0.12) 100%)",
                    }}
                  >
                    <p
                      className="text-[8px] uppercase tracking-[0.25em] font-semibold"
                      style={{ color: config.accentColor }}
                    >
                      {config.hero.eyebrow}
                    </p>
                    <p className="text-xl font-serif text-[#F5F1E8] leading-tight whitespace-pre-line max-w-[70%]">
                      {config.hero.headline}
                    </p>
                    <p className="text-[10px] text-[#BEB4A2] line-clamp-2 max-w-[65%]">
                      {config.hero.subheadline}
                    </p>
                    <div className="flex gap-2 pt-1">
                      <span
                        className="px-2.5 py-1 text-[8px] uppercase tracking-widest font-bold text-[#0B0A08]"
                        style={{ backgroundColor: config.accentColor }}
                      >
                        {config.hero.ctaPrimaryText}
                      </span>
                      <span className="px-2.5 py-1 text-[8px] uppercase tracking-widest border border-[#443C2E] text-[#EFE9DC]">
                        {config.hero.ctaSecondaryText}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 flex-wrap pt-1">
                {["#A4004F", "#870040", "#161416", "#9E7428", "#2F6F4E"].map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => setConfig({ ...config, accentColor: hex })}
                    className="w-6 h-6 rounded-full border border-slate-300 shadow-xs"
                    style={{ backgroundColor: hex }}
                    title={`Use accent ${hex}`}
                  />
                ))}
                <span className="text-[10px] text-slate-400 self-center ml-1">
                  Quick metallic tones
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CATALOG CRUD */}
      {tab === "catalog" && (
        <div className="bg-white border border-[#E6EFE2] rounded-md p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E6EFE2]">
            <div className="flex items-center gap-2 flex-wrap">
              <input
                type="text"
                value={catalogSearch}
                onChange={(e) => setCatalogSearch(e.target.value)}
                placeholder="Search name, brand, SKU..."
                className="bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-[#2F6F4E] w-52"
              />
              <select
                value={catalogFilter}
                onChange={(e) => setCatalogFilter(e.target.value)}
                className="bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#2F6F4E]"
              >
                <option value="All">All Categories</option>
                {LIGHTER_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={openAddProduct}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2F6F4E] hover:bg-[#0F2F2A] text-white text-xs font-bold transition shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Lighter</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#E6EFE2] text-slate-400 text-[10px] uppercase tracking-wider">
                  <th className="py-2.5 px-2">Product</th>
                  <th className="py-2.5 px-2">Category</th>
                  <th className="py-2.5 px-2">Price</th>
                  <th className="py-2.5 px-2">Stock</th>
                  <th className="py-2.5 px-2">Status</th>
                  <th className="py-2.5 px-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6EFE2]">
                {filteredCatalog.map((p) => (
                  <tr key={p.id} className="hover:bg-[#FAFCF9] transition">
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-3 min-w-[220px]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.imageUrl}
                          alt={p.name}
                          className="w-10 h-12 rounded object-cover border border-[#E6EFE2] bg-[#0B0A08] shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-[#0F2F2A] line-clamp-1">{p.name}</p>
                          <p className="text-[10px] text-slate-400 font-mono">
                            {p.brand} · {p.sku}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-slate-600">{p.category}</td>
                    <td className="py-3 px-2 font-bold tabular-nums text-[#0F2F2A]">
                      ৳{p.price.toLocaleString()}
                      {p.compareAtPrice && (
                        <span className="text-[10px] text-slate-400 line-through font-normal block">
                          ৳{p.compareAtPrice.toLocaleString()}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-2">
                      <span
                        className={`font-bold tabular-nums ${
                          p.stock <= 10 ? "text-amber-600" : "text-[#2F6F4E]"
                        }`}
                      >
                        {p.stock}
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                          p.isActive
                            ? "bg-[#F1F7ED] text-[#2F6F4E] border-[#2F6F4E]/20"
                            : "bg-slate-100 text-slate-500 border-slate-200"
                        }`}
                      >
                        {p.isActive ? "Active" : "Hidden"}
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleProductActive(p)}
                          className="p-1.5 rounded border border-[#E6EFE2] text-slate-500 hover:text-[#2F6F4E] hover:bg-white"
                          title={p.isActive ? "Hide from store" : "Show in store"}
                        >
                          {p.isActive ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditProduct(p)}
                          className="p-1.5 rounded border border-[#E6EFE2] text-slate-500 hover:text-[#0F2F2A] hover:bg-white"
                          title="Edit"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProduct(p)}
                          className="p-1.5 rounded border border-[#E6EFE2] text-slate-400 hover:text-red-600 hover:bg-red-50"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: ORDERS */}
      {tab === "orders" && (
        <div className="bg-white border border-[#E6EFE2] rounded-md p-5 shadow-xs space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-[#E6EFE2]">
            <div className="flex items-center gap-1.5 overflow-x-auto">
              {["all", ...ORDER_STATUSES].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setOrderFilter(st)}
                  className={`px-3 py-1.5 rounded-md text-[11px] font-semibold capitalize whitespace-nowrap border transition ${
                    orderFilter === st
                      ? "bg-[#2F6F4E] text-white border-[#2F6F4E]"
                      : "bg-[#FAFCF9] text-slate-600 border-[#E6EFE2] hover:bg-white"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder="Order #, phone, name, item..."
                  className="bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg pl-8 pr-3 py-1.5 text-xs w-56 focus:outline-none focus:border-[#2F6F4E]"
                />
              </div>
              <button
                type="button"
                onClick={exportOrdersCsv}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F2F2A] hover:bg-[#2F6F4E] text-white text-xs font-bold transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
              <Link
                href="/admin/security"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6EFE2] bg-[#FAFCF9] hover:bg-white text-xs font-semibold text-[#2F6F4E]"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Telegram & Sheets</span>
              </Link>
            </div>
          </div>

          {filteredOrders.length === 0 ? (
            <p className="py-10 text-center text-xs text-slate-400">
              No orders match your filter.
            </p>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <OrderRowCard
                  key={order.id}
                  order={order}
                  products={products}
                  onUpdate={updateOrder}
                  onSync={syncOrder}
                  onDelete={deleteOrder}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 5: PROMOS, SHIPPING, CONTACT & REVIEWS */}
      {tab === "settings" && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Bundle Tiers */}
            <div className="bg-white border border-[#E6EFE2] rounded-md p-6 shadow-xs space-y-4 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-[#E6EFE2]">
                <h2 className="text-sm font-bold text-[#0F2F2A]">Bundle Discounts & bKash</h2>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => saveConfig()}
                  className="px-3 py-1.5 rounded-lg bg-[#2F6F4E] text-white font-bold text-[11px]"
                >
                  Save Rules
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">
                    Free Delivery Min Items
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={config.bundleTiers.freeDeliveryMinQty}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        bundleTiers: {
                          ...config.bundleTiers,
                          freeDeliveryMinQty: Number(e.target.value),
                        },
                      })
                    }
                    className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">
                    bKash Discount (%)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={50}
                    value={config.bundleTiers.bkashDiscountPercent}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        bundleTiers: {
                          ...config.bundleTiers,
                          bkashDiscountPercent: Number(e.target.value),
                        },
                      })
                    }
                    className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">
                    Tier 3 Discount (৳)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={config.bundleTiers.tier3Discount}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        bundleTiers: {
                          ...config.bundleTiers,
                          tier3Discount: Number(e.target.value),
                        },
                      })
                    }
                    className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">
                    Tier 4+ Discount (৳)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={config.bundleTiers.tier4Discount}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        bundleTiers: {
                          ...config.bundleTiers,
                          tier4Discount: Number(e.target.value),
                        },
                      })
                    }
                    className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-[#E6EFE2] space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-[#2F6F4E]" />
                  Courier Rates (BDT)
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-[11px] text-slate-500 block mb-1">Inside Dhaka</label>
                    <input
                      type="number"
                      value={config.shipping.insideDhaka}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          shipping: { ...config.shipping, insideDhaka: Number(e.target.value) },
                        })
                      }
                      className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-2.5 py-2"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-500 block mb-1">Sub-Area</label>
                    <input
                      type="number"
                      value={config.shipping.dhakaSubArea}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          shipping: { ...config.shipping, dhakaSubArea: Number(e.target.value) },
                        })
                      }
                      className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-2.5 py-2"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-500 block mb-1">Outside Dhaka</label>
                    <input
                      type="number"
                      value={config.shipping.outsideDhaka}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          shipping: { ...config.shipping, outsideDhaka: Number(e.target.value) },
                        })
                      }
                      className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-2.5 py-2"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Contact & Footer */}
            <div className="bg-white border border-[#E6EFE2] rounded-md p-6 shadow-xs space-y-3 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-[#E6EFE2]">
                <h2 className="text-sm font-bold text-[#0F2F2A]">Contact & Footer Details</h2>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => saveConfig()}
                  className="px-3 py-1.5 rounded-lg bg-[#2F6F4E] text-white font-bold text-[11px]"
                >
                  Save Info
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">Hotline</label>
                  <input
                    type="text"
                    value={config.contact.hotline}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        contact: { ...config.contact, hotline: e.target.value },
                      })
                    }
                    className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">WhatsApp Digits</label>
                  <input
                    type="text"
                    value={config.contact.whatsapp}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        contact: { ...config.contact, whatsapp: e.target.value },
                      })
                    }
                    className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 font-mono"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">Email</label>
                  <input
                    type="text"
                    value={config.contact.email}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        contact: { ...config.contact, email: e.target.value },
                      })
                    }
                    className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">Trade License</label>
                  <input
                    type="text"
                    value={config.contact.tradeLicense}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        contact: { ...config.contact, tradeLicense: e.target.value },
                      })
                    }
                    className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 font-mono"
                  />
                </div>
              </div>
              <div>
                <label className="font-semibold text-slate-600 block mb-1">Address</label>
                <input
                  type="text"
                  value={config.contact.address}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      contact: { ...config.contact, address: e.target.value },
                    })
                  }
                  className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-600 block mb-1">Footer Brand Story</label>
                <textarea
                  rows={2}
                  value={config.footerStory}
                  onChange={(e) => setConfig({ ...config, footerStory: e.target.value })}
                  className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
                />
              </div>
            </div>
          </div>

          {/* Reviews Manager */}
          <div className="bg-white border border-[#E6EFE2] rounded-md p-6 shadow-xs space-y-4 text-xs">
            <h2 className="text-sm font-bold text-[#0F2F2A] border-b border-[#E6EFE2] pb-2">
              Collector Reviews ({reviews.length})
            </h2>
            <form onSubmit={addReview} className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
              <input
                type="text"
                required
                placeholder="Buyer name"
                value={reviewForm.name}
                onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                className="md:col-span-2 bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
              />
              <input
                type="text"
                placeholder="City"
                value={reviewForm.city}
                onChange={(e) => setReviewForm({ ...reviewForm, city: e.target.value })}
                className="md:col-span-2 bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
              />
              <input
                type="text"
                required
                placeholder="Review quote..."
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                className="md:col-span-5 bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
              />
              <select
                value={reviewForm.rating}
                onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                className="md:col-span-1 bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-2 py-2"
              >
                {[5, 4, 3].map((r) => (
                  <option key={r} value={r}>
                    {r}★
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="md:col-span-2 bg-[#2F6F4E] text-white font-bold rounded-lg px-3 py-2"
              >
                + Add Review
              </button>
            </form>

            <div className="divide-y divide-[#E6EFE2]">
              {reviews.map((r) => (
                <div key={r.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-bold text-[#0F2F2A] flex items-center gap-1.5">
                      {r.name}{" "}
                      <span className="font-normal text-slate-400">· {r.city}</span>
                      <span className="inline-flex items-center text-amber-500 ml-1">
                        {r.rating} <Star className="w-3 h-3 fill-amber-400 ml-0.5" />
                      </span>
                    </p>
                    <p className="text-slate-600 truncate mt-0.5">&ldquo;{r.comment}&rdquo;</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleReview(r)}
                      className="px-2 py-1 rounded border border-[#E6EFE2] text-[10px] font-bold"
                    >
                      {r.isVisible ? "Visible" : "Hidden"}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteReview(r.id)}
                      className="p-1.5 rounded border border-[#E6EFE2] text-slate-400 hover:text-red-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ADD / EDIT PRODUCT MODAL */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#0F2F2A]/50 backdrop-blur-xs"
            onClick={() => setProductModalOpen(false)}
          />
          <form
            onSubmit={submitProduct}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-[#E6EFE2] rounded-lg p-6 shadow-2xl space-y-4 text-xs"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E6EFE2]">
              <h2 className="text-base font-bold text-[#0F2F2A]">
                {editingProductId ? "Edit Lighter" : "Add New Lighter"}
              </h2>
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                className="p-1 text-slate-400 hover:text-[#0F2F2A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="sm:col-span-2">
                <label className="font-semibold text-slate-600 block mb-1">Product Name *</label>
                <input
                  required
                  type="text"
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-600 block mb-1">Brand</label>
                <input
                  type="text"
                  value={productForm.brand}
                  onChange={(e) => setProductForm({ ...productForm, brand: e.target.value })}
                  className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-600 block mb-1">Category</label>
                <select
                  value={productForm.category}
                  onChange={(e) =>
                    setProductForm({
                      ...productForm,
                      category: e.target.value as LighterCategory,
                    })
                  }
                  className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
                >
                  {LIGHTER_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-semibold text-slate-600 block mb-1">Price (BDT) *</label>
                <input
                  required
                  type="number"
                  min={1}
                  value={productForm.price}
                  onChange={(e) =>
                    setProductForm({ ...productForm, price: Number(e.target.value) })
                  }
                  className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-600 block mb-1">
                  Compare-at Price (BDT)
                </label>
                <input
                  type="number"
                  min={0}
                  value={productForm.compareAtPrice}
                  onChange={(e) =>
                    setProductForm({ ...productForm, compareAtPrice: Number(e.target.value) })
                  }
                  className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-600 block mb-1">Stock Qty</label>
                <input
                  type="number"
                  min={0}
                  value={productForm.stock}
                  onChange={(e) =>
                    setProductForm({ ...productForm, stock: Number(e.target.value) })
                  }
                  className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-600 block mb-1">SKU / Badge</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="SKU"
                    value={productForm.sku}
                    onChange={(e) => setProductForm({ ...productForm, sku: e.target.value })}
                    className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-2 py-2 font-mono"
                  />
                  <input
                    type="text"
                    placeholder="Badge"
                    value={productForm.badge}
                    onChange={(e) => setProductForm({ ...productForm, badge: e.target.value })}
                    className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-2 py-2"
                  />
                </div>
              </div>
              <div>
                <label className="font-semibold text-slate-600 block mb-1">Finish</label>
                <input
                  type="text"
                  value={productForm.finish}
                  onChange={(e) => setProductForm({ ...productForm, finish: e.target.value })}
                  className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-600 block mb-1">Fuel Type</label>
                <input
                  type="text"
                  value={productForm.fuelType}
                  onChange={(e) => setProductForm({ ...productForm, fuelType: e.target.value })}
                  className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="font-semibold text-slate-600 block mb-1">Image URL</label>
                <input
                  type="text"
                  value={productForm.imageUrl}
                  onChange={(e) => setProductForm({ ...productForm, imageUrl: e.target.value })}
                  className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 font-mono text-[11px]"
                />
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {LIGHTER_IMAGE_PRESETS.filter((p) => !p.url.includes("hero-lighter")).map(
                    (preset) => (
                      <button
                        key={preset.url}
                        type="button"
                        onClick={() => setProductForm({ ...productForm, imageUrl: preset.url })}
                        className={`px-2 py-1 text-[10px] rounded border ${
                          productForm.imageUrl === preset.url
                            ? "bg-[#F1F7ED] border-[#2F6F4E] text-[#2F6F4E] font-bold"
                            : "border-[#E6EFE2] text-slate-600"
                        }`}
                      >
                        {preset.label}
                      </button>
                    )
                  )}
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="font-semibold text-slate-600 block mb-1">Description</label>
                <textarea
                  rows={2}
                  value={productForm.description}
                  onChange={(e) =>
                    setProductForm({ ...productForm, description: e.target.value })
                  }
                  className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="font-semibold text-slate-600 block mb-1">
                  Bullet Features (one per line)
                </label>
                <textarea
                  rows={3}
                  value={productForm.featuresText}
                  onChange={(e) =>
                    setProductForm({ ...productForm, featuresText: e.target.value })
                  }
                  className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
                />
              </div>
              <div className="sm:col-span-2 flex items-center gap-6 pt-1">
                <label className="flex items-center gap-2 font-semibold text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.isFeatured}
                    onChange={(e) =>
                      setProductForm({ ...productForm, isFeatured: e.target.checked })
                    }
                    className="accent-[#2F6F4E]"
                  />
                  Featured on top
                </label>
                <label className="flex items-center gap-2 font-semibold text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.isActive}
                    onChange={(e) =>
                      setProductForm({ ...productForm, isActive: e.target.checked })
                    }
                    className="accent-[#2F6F4E]"
                  />
                  Visible on /lighter
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-[#E6EFE2]">
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700 font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-lg bg-[#2F6F4E] hover:bg-[#0F2F2A] text-white font-bold"
              >
                {saving ? "Saving..." : editingProductId ? "Update Lighter" : "Publish Lighter"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

function OrderRowCard({
  order,
  products,
  onUpdate,
  onSync,
  onDelete,
}: {
  order: LighterOrder;
  products: LighterProduct[];
  onUpdate: (
    orderId: string,
    patch: {
      status?: LighterOrderStatus;
      courierProvider?: string;
      trackingNumber?: string;
      adminNote?: string;
    }
  ) => Promise<void>;
  onSync: (orderId: string, target: "telegram" | "sheets" | "both") => Promise<void>;
  onDelete: (order: LighterOrder) => Promise<void>;
}) {
  const [status, setStatus] = useState<LighterOrderStatus>(order.status);
  const [courier, setCourier] = useState(order.courierProvider || "Steadfast");
  const [tracking, setTracking] = useState(order.trackingNumber || "");
  const [adminNote, setAdminNote] = useState(order.adminNote || "");

  const cleanPhone = order.customerPhone.replace(/\D/g, "");
  const waPhone = cleanPhone.startsWith("880")
    ? cleanPhone
    : cleanPhone.startsWith("0")
      ? `88${cleanPhone}`
      : `880${cleanPhone}`;

  const printSlip = () => {
    const win = window.open("", "_blank", "width=760,height=640");
    if (!win) return;
    const rows = order.items
      .map(
        (i) =>
          `<tr><td style="padding:8px;border-bottom:1px solid #ddd">${i.name} (${i.sku})</td><td style="padding:8px;border-bottom:1px solid #ddd;text-align:center">${i.quantity}</td><td style="padding:8px;border-bottom:1px solid #ddd;text-align:right">${(i.price * i.quantity).toLocaleString()} Tk</td></tr>`
      )
      .join("");
    win.document.write(`
      <html><head><title>Invoice ${order.orderNumber}</title></head>
      <body style="font-family:Arial,sans-serif;padding:28px;color:#111">
        <div style="display:flex;justify-content:space-between;border-bottom:2px solid #111;padding-bottom:12px">
          <div><h2 style="margin:0">EMBER by Elyqor</h2><small>Packing Slip & COD Invoice</small></div>
          <div style="text-align:right"><strong>${order.orderNumber}</strong><br/><small>${new Date(order.createdAt).toLocaleString()}</small></div>
        </div>
        <p style="margin-top:16px"><strong>Customer:</strong> ${order.customerName} (${order.customerPhone})<br/>
        <strong>Address:</strong> ${order.deliveryAddress}, ${order.district}<br/>
        <strong>Payment:</strong> ${order.paymentMethod.toUpperCase()} ${order.bkashTrxId ? `(${order.bkashTrxId})` : ""}</p>
        <table style="width:100%;border-collapse:collapse;margin-top:16px">
          <thead><tr style="background:#f5f5f5"><th style="padding:8px;text-align:left">Product</th><th style="padding:8px">Qty</th><th style="padding:8px;text-align:right">Amount</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
        <div style="text-align:right;margin-top:16px;font-size:14px">
          Subtotal: ${order.subtotal.toLocaleString()} Tk<br/>
          Discounts: -${(order.bundleDiscount + order.bkashDiscount).toLocaleString()} Tk<br/>
          Shipping: ${order.shippingCharge} Tk<br/>
          <strong style="font-size:18px">Total Payable: ${order.total.toLocaleString()} Tk</strong>
        </div>
        ${order.notes ? `<p style="margin-top:16px;padding:10px;background:#f8f8f8;border-left:3px solid #111"><strong>Gift/Customer Note:</strong> ${order.notes}</p>` : ""}
        <script>window.print();</script>
      </body></html>
    `);
    win.document.close();
  };

  return (
    <div className="border border-[#E6EFE2] bg-[#FAFCF9] rounded-md p-4 space-y-3.5 text-xs">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-[#E6EFE2]">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-mono font-bold text-[#0F2F2A] text-sm">{order.orderNumber}</span>
          <span className={`px-2 py-0.5 rounded border text-[10px] font-bold uppercase ${STATUS_BADGE[order.status]}`}>
            {order.status}
          </span>
          <span className="text-[11px] text-slate-500 font-medium">
            · {new Date(order.createdAt).toLocaleString()}
          </span>
          <span className="text-[11px] text-slate-600 font-semibold">
            · {order.paymentMethod.toUpperCase()}
            {order.bkashTrxId ? ` (${order.bkashTrxId})` : ""}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => onSync(order.id, "telegram")}
            title={order.telegramError || "Send/retry Telegram alert"}
            className={`px-2 py-0.5 rounded border text-[10px] font-bold flex items-center gap-1 ${
              order.telegramSent
                ? "bg-[#F1F7ED] text-[#2F6F4E] border-[#2F6F4E]/25"
                : "bg-white text-slate-500 border-[#E6EFE2] hover:border-[#2F6F4E]"
            }`}
          >
            <Send className="w-2.5 h-2.5" />
            <span>{order.telegramSent ? "TG Sent" : "Send TG"}</span>
          </button>

          <button
            type="button"
            onClick={() => onSync(order.id, "sheets")}
            title={order.sheetsError || "Sync/retry Google Sheets row"}
            className={`px-2 py-0.5 rounded border text-[10px] font-bold flex items-center gap-1 ${
              order.sheetsSynced
                ? "bg-[#F1F7ED] text-[#2F6F4E] border-[#2F6F4E]/25"
                : "bg-white text-slate-500 border-[#E6EFE2] hover:border-[#2F6F4E]"
            }`}
          >
            <FileSpreadsheet className="w-2.5 h-2.5" />
            <span>{order.sheetsSynced ? "Sheet Synced" : "Sync Sheet"}</span>
          </button>

          <span className="text-sm font-black tabular-nums text-[#2F6F4E] ml-1">
            {order.total.toLocaleString()} Tk
          </span>
        </div>
      </div>

      {/* Main Content: Customer + Rich Product Cards with Image & Direct Links */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Customer Details */}
        <div className="lg:col-span-4 space-y-2">
          <p className="font-bold text-[#0F2F2A] text-sm">{order.customerName}</p>
          <p className="font-mono text-slate-700">{order.customerPhone}</p>
          <p className="text-slate-600 leading-relaxed">
            {order.deliveryAddress}
            <span className="block text-[11px] text-slate-400">
              District: {order.district} · Zone: {order.shippingZone}
            </span>
          </p>
          <p className="text-[11px] text-slate-500">
            Subtotal: {order.subtotal.toLocaleString()} · Disc: -{order.bundleDiscount + order.bkashDiscount} · Ship: {order.shippingCharge} Tk
          </p>
          {order.notes && (
            <p className="p-2 rounded bg-amber-50 border border-amber-200 text-[11px] text-amber-800">
              <strong>Gift/Note:</strong> {order.notes}
            </p>
          )}
          <div className="flex items-center gap-1.5 pt-1 flex-wrap">
            <a
              href={`tel:${order.customerPhone}`}
              className="px-2.5 py-1 rounded border border-[#E6EFE2] bg-white hover:bg-[#F1F7ED] text-[10px] font-bold text-[#0F2F2A] inline-flex items-center gap-1"
            >
              <Phone className="w-3 h-3 text-[#2F6F4E]" /> Call
            </a>
            <a
              href={`https://wa.me/${waPhone}?text=${encodeURIComponent(`Assalamu Alaikum ${order.customerName}, confirming your EMBER order ${order.orderNumber} (${order.total} Tk).`)}`}
              target="_blank"
              rel="noreferrer"
              className="px-2.5 py-1 rounded border border-[#2F6F4E]/30 bg-[#F1F7ED] hover:bg-[#2F6F4E] hover:text-white text-[10px] font-bold text-[#2F6F4E] inline-flex items-center gap-1 transition"
            >
              <MessageCircle className="w-3 h-3" /> WhatsApp
            </a>
            <button
              type="button"
              onClick={printSlip}
              className="px-2.5 py-1 rounded border border-[#E6EFE2] bg-white hover:bg-slate-50 text-[10px] font-bold text-slate-600 inline-flex items-center gap-1"
            >
              <Printer className="w-3 h-3" /> Invoice
            </button>
          </div>
        </div>

        {/* Ordered Items with Thumbnail Photos & Direct Clickable Links */}
        <div className="lg:col-span-5 space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Ordered Products ({order.itemCount})
          </p>
          <div className="space-y-2">
            {order.items.map((item, idx) => {
              const matched = products.find((p) => p.id === item.productId);
              const slug = item.slug || matched?.slug;
              const href = slug ? `/lighter/products/${slug}` : item.productUrl || "/lighter";
              const imgUrl = item.imageUrl || matched?.imageUrl || "/lighter/prod-zodiac-brass.jpg";
              return (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-2 bg-white border border-[#E6EFE2] rounded-md"
                >
                  <a href={href} target="_blank" rel="noreferrer" className="shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imgUrl}
                      alt={item.name}
                      className="w-12 h-14 object-cover rounded border border-[#E6EFE2] bg-[#121011]"
                    />
                  </a>
                  <div className="flex-1 min-w-0">
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-[#0F2F2A] hover:text-[#2F6F4E] line-clamp-1 inline-flex items-center gap-1"
                    >
                      <span className="truncate">{item.name}</span>
                      <ExternalLink className="w-3 h-3 shrink-0 text-[#2F6F4E]" />
                    </a>
                    <p className="text-[10px] text-slate-500 font-mono">
                      SKU: {item.sku} · Qty: <strong>{item.quantity}</strong> × {item.price.toLocaleString()} Tk
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">
                      {item.finish || matched?.finish || item.brand}
                    </p>
                  </div>
                  <span className="font-bold tabular-nums text-[#0F2F2A] shrink-0">
                    {(item.price * item.quantity).toLocaleString()} Tk
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Fulfillment Controls */}
        <div className="lg:col-span-3 space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Fulfillment & Note
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as LighterOrderStatus)}
              className="bg-white border border-[#E6EFE2] rounded px-2 py-1.5 text-[11px]"
            >
              {ORDER_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <select
              value={courier}
              onChange={(e) => setCourier(e.target.value)}
              className="bg-white border border-[#E6EFE2] rounded px-2 py-1.5 text-[11px]"
            >
              <option value="Steadfast">Steadfast</option>
              <option value="Pathao">Pathao</option>
              <option value="RedX">RedX</option>
            </select>
          </div>
          <input
            type="text"
            value={tracking}
            onChange={(e) => setTracking(e.target.value)}
            placeholder="Courier Tracking ID"
            className="w-full bg-white border border-[#E6EFE2] rounded px-2.5 py-1.5 text-[11px] font-mono"
          />
          <input
            type="text"
            value={adminNote}
            onChange={(e) => setAdminNote(e.target.value)}
            placeholder="Internal admin note..."
            className="w-full bg-white border border-[#E6EFE2] rounded px-2.5 py-1.5 text-[11px]"
          />
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                onUpdate(order.id, {
                  status,
                  courierProvider: courier,
                  trackingNumber: tracking,
                  adminNote,
                })
              }
              className="flex-1 px-3 py-1.5 rounded bg-[#2F6F4E] hover:bg-[#0F2F2A] text-white font-bold text-[11px]"
            >
              Save Order
            </button>
            <button
              type="button"
              onClick={() => onDelete(order)}
              className="p-1.5 rounded border border-red-200 text-red-500 hover:bg-red-50"
              title="Delete Order"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

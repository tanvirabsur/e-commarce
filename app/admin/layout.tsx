"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Search,
  ShieldCheck,
  Users,
  Bell,
  HelpCircle,
  Settings,
  ShoppingBag,
  Store,
  CreditCard,
  LineChart,
  Bot,
  Lock,
  Gift,
  Menu,
  X,
  Flame,
  ExternalLink,
  LogOut,
  Clock,
} from "lucide-react";

interface ActiveSession {
  email: string;
  name: string;
  telegramPhone: string;
  role: string;
  exp: number;
}

function formatRemaining(expUnix: number): string {
  const diff = Math.max(0, expUnix - Math.floor(Date.now() / 1000));
  const days = Math.floor(diff / 86400);
  const hours = Math.floor((diff % 86400) / 3600);
  if (days > 0) return `${days}d ${hours}h left`;
  const mins = Math.floor((diff % 3600) / 60);
  return `${hours}h ${mins}m left`;
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/admin/login";

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authChecking, setAuthChecking] = useState(!isLoginPage);
  const [session, setSession] = useState<ActiveSession | null>(null);

  useEffect(() => {
    if (isLoginPage) {
      setAuthChecking(false);
      return;
    }

    let active = true;
    setAuthChecking(true);
    fetch("/api/admin-auth/session", { cache: "no-store" })
      .then(async (res) => {
        if (!active) return;
        if (!res.ok) {
          router.replace(`/admin/login?next=${encodeURIComponent(pathname)}`);
          return;
        }
        const data = await res.json();
        if (data?.authenticated && data.session) {
          setSession(data.session);
          setAuthChecking(false);
        } else {
          router.replace(`/admin/login?next=${encodeURIComponent(pathname)}`);
        }
      })
      .catch(() => {
        if (active) router.replace(`/admin/login?next=${encodeURIComponent(pathname)}`);
      });

    return () => {
      active = false;
    };
  }, [isLoginPage, pathname, router]);

  const handleLogout = async () => {
    await fetch("/api/admin-auth/logout", { method: "POST" });
    setSession(null);
    router.replace("/admin/login");
  };

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#F8FAF8] flex flex-col items-center justify-center gap-3 text-[#0F2F2A]">
        <div className="w-8 h-8 border-2 border-[#E6EFE2] border-t-[#2F6F4E] rounded-full animate-spin" />
        <p className="text-xs font-semibold text-slate-500">Verifying 3-day admin session...</p>
      </div>
    );
  }

  const isNavActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  const navContent = (
    <div className="p-4 space-y-5 flex-1 flex flex-col justify-between">
      <div className="space-y-5">
        {/* Brand Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#E6EFE2]/80">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#2F6F4E] flex items-center justify-center text-white font-black text-sm shadow-xs">
              E
            </div>
            <span className="font-extrabold text-base tracking-tight text-[#0F2F2A]">Elyqor</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="p-1 rounded-md text-slate-400 hover:text-[#0F2F2A] hover:bg-[#F1F7ED] transition lg:hidden"
            title="Close menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Section 1: GENERAL */}
        <div className="space-y-0.5">
          <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            General
          </div>

          <Link
            href="/admin"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-semibold transition ${
              isNavActive("/admin")
                ? "bg-[#F1F7ED] text-[#2F6F4E] font-bold shadow-xs"
                : "text-slate-600 hover:bg-[#FAFCF9] hover:text-[#0F2F2A]"
            }`}
          >
            <LayoutDashboard className="w-4 h-4 shrink-0 text-[#2F6F4E]" />
            <span>Dashboard</span>
          </Link>

          <Link
            href="/admin/finance"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-semibold transition ${
              isNavActive("/admin/finance")
                ? "bg-[#F1F7ED] text-[#2F6F4E] font-bold shadow-xs"
                : "text-slate-600 hover:bg-[#FAFCF9] hover:text-[#0F2F2A]"
            }`}
          >
            <CreditCard className="w-4 h-4 shrink-0" />
            <span>Payment & Ledger</span>
          </Link>

          <Link
            href="/admin/sellers"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-semibold transition ${
              isNavActive("/admin/sellers")
                ? "bg-[#F1F7ED] text-[#2F6F4E] font-bold shadow-xs"
                : "text-slate-600 hover:bg-[#FAFCF9] hover:text-[#0F2F2A]"
            }`}
          >
            <Users className="w-4 h-4 shrink-0" />
            <span>Merchants</span>
          </Link>

          <Link
            href="/admin/moderation"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-semibold transition ${
              isNavActive("/admin/moderation")
                ? "bg-[#F1F7ED] text-[#2F6F4E] font-bold shadow-xs"
                : "text-slate-600 hover:bg-[#FAFCF9] hover:text-[#0F2F2A]"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Moderation</span>
            </div>
          </Link>
        </div>

        {/* Section 2: SUB-STORES */}
        <div className="space-y-0.5 pt-1">
          <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Sub-Stores
          </div>

          <Link
            href="/admin/lighter"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-semibold transition ${
              isNavActive("/admin/lighter")
                ? "bg-[#F1F7ED] text-[#2F6F4E] font-bold shadow-xs"
                : "text-slate-600 hover:bg-[#FAFCF9] hover:text-[#0F2F2A]"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Flame className="w-4 h-4 shrink-0 text-[#D9A441]" />
              <span>Lighter Sub-Store</span>
            </div>
            <span className="bg-[#FAF3E0] text-[#9A6B15] text-[9px] font-bold px-1.5 py-0.5 rounded border border-[#D9A441]/30">
              SUB
            </span>
          </Link>

          <Link
            href="/lighter"
            target="_blank"
            className="flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-semibold text-slate-500 hover:bg-[#FAFCF9] hover:text-[#2F6F4E] transition"
          >
            <div className="flex items-center gap-2.5">
              <Store className="w-4 h-4 shrink-0" />
              <span>Open Live Store</span>
            </div>
            <ExternalLink className="w-3 h-3 shrink-0" />
          </Link>
        </div>

        {/* Section 3: TOOLS & SECURITY */}
        <div className="space-y-0.5 pt-1">
          <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Tools & Security
          </div>

          <Link
            href="/admin/security"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-semibold transition ${
              isNavActive("/admin/security")
                ? "bg-[#F1F7ED] text-[#2F6F4E] font-bold shadow-xs"
                : "text-slate-600 hover:bg-[#FAFCF9] hover:text-[#0F2F2A]"
            }`}
          >
            <Lock className="w-4 h-4 shrink-0 text-[#2F6F4E]" />
            <span>Telegram & Sheets</span>
          </Link>

          <Link
            href="/seller/products"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-[#FAFCF9] hover:text-[#0F2F2A] transition"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span>Catalog Products</span>
          </Link>

          <Link
            href="/admin/seo"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-semibold transition ${
              isNavActive("/admin/seo")
                ? "bg-[#F1F7ED] text-[#2F6F4E] font-bold shadow-xs"
                : "text-slate-600 hover:bg-[#FAFCF9] hover:text-[#0F2F2A]"
            }`}
          >
            <LineChart className="w-4 h-4 shrink-0" />
            <span>SEO Analytics</span>
          </Link>

          <div className="flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-semibold text-slate-600">
            <div className="flex items-center gap-2.5">
              <Bot className="w-4 h-4 shrink-0" />
              <span>AI Moderation</span>
            </div>
            <span className="bg-[#F1F7ED] text-[#2F6F4E] text-[9px] font-bold px-1.5 py-0.5 rounded border border-[#2F6F4E]/20">
              BETA
            </span>
          </div>
        </div>
      </div>

      {/* Sidebar Footer Session Box */}
      <div className="p-3 border-t border-[#E6EFE2] space-y-2 bg-[#FAFCF9] rounded-lg">
        <div className="p-2.5 rounded-lg bg-white border border-[#E6EFE2] shadow-xs space-y-1.5">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-md bg-[#2F6F4E] text-white flex items-center justify-center font-bold text-xs shrink-0">
              {(session?.name || "A").slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-[#0F2F2A] truncate">
                {session?.name || "Admin"}
              </p>
              <p className="text-[10px] text-slate-400 truncate">{session?.email}</p>
            </div>
          </div>
          {session?.exp && (
            <p className="text-[10px] text-[#2F6F4E] font-semibold flex items-center gap-1 pt-0.5">
              <Clock className="w-3 h-3" />
              Session: {formatRemaining(session.exp)}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full py-1.5 px-2 rounded-md border border-red-200 bg-red-50/70 hover:bg-red-100 text-red-700 text-[11px] font-bold flex items-center justify-center gap-1.5 transition"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAF8] text-[#0F2F2A] flex font-sans antialiased">
      <aside className="w-64 bg-white border-r border-[#E6EFE2] flex flex-col justify-between shrink-0 hidden lg:flex sticky top-0 h-screen overflow-y-auto z-30">
        {navContent}
      </aside>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0F2F2A]/50 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] bg-white h-full shadow-2xl z-10 flex flex-col">
            {navContent}
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-white border-b border-[#E6EFE2] px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between sticky top-0 z-40 shadow-xs">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-1.5 rounded-lg border border-[#E6EFE2] text-slate-600 hover:text-[#0F2F2A] hover:bg-[#FAFCF9] lg:hidden transition"
              title="Open Navigation"
            >
              <Menu className="w-4 h-4" />
            </button>

            <div className="relative w-44 sm:w-72 md:w-80">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search console..."
                className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg pl-8 pr-10 py-1.5 text-xs text-[#0F2F2A] focus:outline-none focus:border-[#2F6F4E] transition"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <Link
              href="/admin/security"
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#F1F7ED] border border-[#2F6F4E]/20 text-[10px] font-bold text-[#2F6F4E]"
              title="Session & Integrations"
            >
              <Clock className="w-3 h-3" />
              <span>{session?.exp ? formatRemaining(session.exp) : "3d session"}</span>
            </Link>

            <button
              type="button"
              className="p-1.5 rounded-lg border border-[#E6EFE2] text-slate-500 hover:text-[#0F2F2A] hover:bg-[#FAFCF9] transition relative"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="w-1.5 h-1.5 bg-[#D9A441] rounded-full absolute top-1.5 right-1.5" />
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="p-1.5 rounded-lg border border-[#E6EFE2] text-slate-500 hover:text-red-600 hover:border-red-200 transition"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 xl:p-10 max-w-[1600px] w-full mx-auto space-y-6">
          {children}
        </main>
      </div>
    </div>
  );
}

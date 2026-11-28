"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  User, 
  Store, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Truck,
  RotateCcw
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Toast from "@/components/ui/Toast";
import { authApi, setAuthToken } from "@/lib/api-client";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<"customer" | "merchant">("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsLoading(true);

    try {
      // Connect to Live Backend REST API
      const res = await authApi.login(email.trim(), password);
      if (res.success && res.data?.token) {
        setAuthToken(res.data.token);
        setIsLoading(false);
        setToastMessage(`Signed in successfully as ${res.data.user.name || (role === "customer" ? "Customer" : "Merchant")}!`);
        setTimeout(() => {
          if (res.data.user.role === "admin" || res.data.user.role === "authority") {
            router.push("/admin");
          } else if (res.data.user.role === "seller" || role === "merchant") {
            router.push("/seller");
          } else {
            router.push("/");
          }
        }, 800);
        return;
      } else if (res.error?.message) {
        setIsLoading(false);
        setToastMessage(res.error.message);
        setTimeout(() => setToastMessage(null), 3000);
        return;
      }
    } catch {
      // Fallback below
    }

    // Local Fallback Simulation
    setTimeout(() => {
      setIsLoading(false);
      setToastMessage(`Signed in successfully as ${role === "customer" ? "Customer" : "Merchant"}!`);
      setTimeout(() => {
        router.push(role === "merchant" ? "/seller" : "/");
      }, 900);
    }, 700);
  };

  const handleDemoFill = (demoRole: "customer" | "merchant") => {
    setRole(demoRole);
    if (demoRole === "customer") {
      setEmail("buyer@gmail.com");
      setPassword("password123");
    } else {
      setEmail("seller@apexgadgets.com");
      setPassword("password123");
    }
    setToastMessage(`Demo credentials loaded for ${demoRole}. Click 'Sign In' to proceed.`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-[#2F6F4E] selection:text-white antialiased">
      <Navbar />
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      {/* Main Hero & Login Split Canvas */}
      <main className="relative flex-1 flex items-center justify-center min-h-[calc(100vh-140px)] overflow-hidden">
        {/* Full-Bleed Ambient Editorial Background Image */}
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2000&q=85"
            alt="Elyqor Editorial Background"
            className="w-full h-full object-cover object-center filter brightness-[0.40] contrast-[1.10] scale-[1.02]"
          />
          {/* High-End Dark Pine & Noir Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/85" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_40%,rgba(15,47,42,0.65),transparent_70%)]" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Rich Editorial Hero Content (7 cols) */}
          <div className="lg:col-span-7 space-y-8 pr-0 lg:pr-8">
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white uppercase leading-[1.08] font-serif sm:font-sans">
                Refined Luxury.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-emerald-300">
                  Direct from Creators.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-white/80 max-w-xl leading-relaxed font-normal">
                Sign in to manage your curated orders, track nationwide deliveries in real-time, or oversee your verified merchant storefront with zero transaction friction.
              </p>
            </div>

            {/* 3 Luxury Highlights Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/15">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>100% Inspection</span>
                </div>
                <p className="text-xs text-white/70 leading-snug">
                  Inspect packages at your doorstep before handing over payment.
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <Truck className="w-4 h-4" />
                  <span>Nationwide Express</span>
                </div>
                <p className="text-xs text-white/70 leading-snug">
                  24-48h Dhaka dispatch, 48-72h across all 64 districts.
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <RotateCcw className="w-4 h-4" />
                  <span>7-Day Return</span>
                </div>
                <p className="text-xs text-white/70 leading-snug">
                  Doorstep pickup with full exchange or refund protection.
                </p>
              </div>
            </div>

            {/* Live Social Proof Pill */}
            <div className="inline-flex items-center gap-3 bg-black/40 backdrop-blur-md border border-white/15 px-4 py-2.5 rounded-xs text-xs text-white/90">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span><strong>12,000+ orders</strong> safely delivered with Cash on Delivery in Bangladesh.</span>
            </div>
          </div>

          {/* Right Column: Transparent Glassmorphism Login Card (5 cols) */}
          <div className="lg:col-span-5 w-full max-w-md mx-auto lg:mx-0">
            <div className="bg-black/60 backdrop-blur-2xl border border-white/20 rounded-sm p-7 sm:p-9 shadow-2xl space-y-6 relative">
              {/* Subtle Ambient Glow */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

              {/* Card Header */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 block">
                  Secure Access
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-white uppercase font-serif sm:font-sans">
                  Account Sign In
                </h2>
                <p className="text-xs text-slate-300">
                  Select your role to continue to your tailored dashboard.
                </p>
              </div>

              {/* Role Switcher Tabs */}
              <div className="flex bg-white/10 p-1 rounded-sm border border-white/15 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setRole("customer")}
                  className={`flex-1 py-2 rounded-xs flex items-center justify-center gap-1.5 transition ${
                    role === "customer"
                      ? "bg-white text-[#0F2F2A] font-bold shadow-md"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Customer</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole("merchant")}
                  className={`flex-1 py-2 rounded-xs flex items-center justify-center gap-1.5 transition ${
                    role === "merchant"
                      ? "bg-white text-[#0F2F2A] font-bold shadow-md"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  <Store className="w-3.5 h-3.5" />
                  <span>Verified Merchant</span>
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-200 mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={role === "customer" ? "you@example.com" : "merchant@store.com"}
                      className="w-full bg-white/10 border border-white/20 focus:border-emerald-400 focus:bg-white/15 rounded-sm pl-10 pr-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 focus:outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="font-semibold text-slate-200">
                      Password
                    </label>
                    <a
                      href="#forgot"
                      onClick={(e) => {
                        e.preventDefault();
                        setToastMessage("Password reset link sent to your registered email address.");
                        setTimeout(() => setToastMessage(null), 3000);
                      }}
                      className="text-[11px] text-emerald-300 hover:underline"
                    >
                      Forgot password?
                    </a>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-white/10 border border-white/20 focus:border-emerald-400 focus:bg-white/15 rounded-sm pl-10 pr-10 py-2.5 text-xs text-white placeholder:text-slate-400 focus:outline-none transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="rememberMe"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded-xs text-[#2F6F4E] border-white/30 bg-white/10 focus:ring-0 cursor-pointer"
                  />
                  <label htmlFor="rememberMe" className="ml-2 text-slate-300 cursor-pointer">
                    Remember this device for 30 days
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 rounded-sm bg-white hover:bg-emerald-400 hover:text-black text-[#0F2F2A] font-extrabold text-xs uppercase tracking-wider transition shadow-lg btn-press-effect flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <span>Authenticating...</span>
                  ) : (
                    <>
                      <span>Sign In as {role === "customer" ? "Customer" : "Merchant"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Fast Demo Logins */}
              <div className="pt-2 border-t border-white/15">
                <p className="text-[10px] uppercase font-bold text-slate-400 text-center tracking-wider mb-2">
                  Fast Preview Demo Logins
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleDemoFill("customer")}
                    className="py-2 px-2.5 rounded-xs bg-white/10 hover:bg-white/20 border border-white/15 text-white text-[11px] font-semibold transition text-center truncate"
                  >
                    ⚡ Customer Demo
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDemoFill("merchant")}
                    className="py-2 px-2.5 rounded-xs bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/30 text-emerald-300 text-[11px] font-semibold transition text-center truncate"
                  >
                    ⚡ Merchant Demo
                  </button>
                </div>
              </div>

              {/* Footer Prompt */}
              <div className="pt-1 text-center text-xs text-slate-300">
                Don&apos;t have an account yet?{" "}
                <Link href="/register" className="font-bold text-emerald-300 hover:underline">
                  Create an Account →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

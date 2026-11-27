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
  CheckCircle2
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Toast from "@/components/ui/Toast";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<"customer" | "merchant">("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setToastMessage(`Welcome back! Signed in as ${role === "customer" ? "Customer" : "Merchant"}.`);
      setTimeout(() => {
        if (role === "merchant") {
          router.push("/seller");
        } else {
          router.push("/");
        }
      }, 1000);
    }, 800);
  };

  const handleDemoFill = (demoRole: "customer" | "merchant") => {
    setRole(demoRole);
    if (demoRole === "customer") {
      setEmail("customer@elyqor.com");
      setPassword("elyqor2026");
    } else {
      setEmail("merchant@apexgadgets.com");
      setPassword("merchant2026");
    }
    setToastMessage(`Demo credentials loaded for ${demoRole}. Click 'Sign In' to proceed.`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#FAFCF9] text-[#0F2F2A] flex flex-col font-sans selection:bg-[#2F6F4E] selection:text-white antialiased">
      <Navbar />
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      <main className="flex-1 flex items-center justify-center py-12 sm:py-20 px-4 sm:px-6">
        <div className="w-full max-w-md">
          {/* Card Container */}
          <div className="bg-white rounded-xl border border-slate-200/90 shadow-sm p-6 sm:p-9 space-y-6">
            {/* Header */}
            <div className="text-center space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#2F6F4E] block">
                Elyqor Studio Portal
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F2F2A] tracking-tight font-serif sm:font-sans">
                Welcome Back
              </h1>
              <p className="text-xs text-slate-500">
                Sign in to manage your orders, wishlist, or merchant storefront.
              </p>
            </div>

            {/* Role Switcher Tabs */}
            <div className="flex bg-[#F4F5F7] p-1 rounded-lg border border-slate-200/80 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setRole("customer")}
                className={`flex-1 py-2 rounded-md flex items-center justify-center gap-1.5 transition ${
                  role === "customer"
                    ? "bg-white text-[#0F2F2A] shadow-xs font-bold"
                    : "text-slate-500 hover:text-[#0F2F2A]"
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>Customer</span>
              </button>
              <button
                type="button"
                onClick={() => setRole("merchant")}
                className={`flex-1 py-2 rounded-md flex items-center justify-center gap-1.5 transition ${
                  role === "merchant"
                    ? "bg-white text-[#0F2F2A] shadow-xs font-bold"
                    : "text-slate-500 hover:text-[#0F2F2A]"
                }`}
              >
                <Store className="w-3.5 h-3.5" />
                <span>Verified Merchant</span>
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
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
                    className="w-full bg-[#F4F5F7] border border-slate-200 focus:border-[#0F2F2A] focus:bg-white rounded-md pl-10 pr-3.5 py-2.5 text-xs text-[#0F2F2A] focus:outline-none transition"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold text-slate-700">
                    Password
                  </label>
                  <a
                    href="#forgot"
                    onClick={(e) => {
                      e.preventDefault();
                      setToastMessage("Password reset link sent to your registered email address.");
                      setTimeout(() => setToastMessage(null), 3000);
                    }}
                    className="text-[11px] text-[#2F6F4E] hover:underline"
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
                    className="w-full bg-[#F4F5F7] border border-slate-200 focus:border-[#0F2F2A] focus:bg-white rounded-md pl-10 pr-10 py-2.5 text-xs text-[#0F2F2A] focus:outline-none transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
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
                  className="w-4 h-4 rounded text-[#2F6F4E] border-slate-300 focus:ring-0 cursor-pointer"
                />
                <label htmlFor="rememberMe" className="ml-2 text-slate-600 cursor-pointer">
                  Remember this device for 30 days
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 rounded-md bg-[#0F2F2A] hover:bg-[#2F6F4E] text-white font-bold text-xs uppercase tracking-wider transition shadow-md btn-press-effect flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <span>Authenticating...</span>
                ) : (
                  <>
                    <span>Sign In to {role === "customer" ? "Account" : "Merchant Console"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>

            {/* Quick Demo Login Fill Buttons */}
            <div className="pt-2 border-t border-slate-100">
              <p className="text-[10px] uppercase font-bold text-slate-400 text-center tracking-wider mb-2">
                Fast Preview Demo Logins
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleDemoFill("customer")}
                  className="py-2 px-2.5 rounded-md bg-[#F4F5F7] hover:bg-[#EAEAEA] text-[#0F2F2A] text-[11px] font-semibold transition text-center truncate"
                >
                  ⚡ Customer Demo
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoFill("merchant")}
                  className="py-2 px-2.5 rounded-md bg-[#F4F5F7] hover:bg-[#EAEAEA] text-[#2F6F4E] text-[11px] font-semibold transition text-center truncate"
                >
                  ⚡ Merchant Demo
                </button>
              </div>
            </div>

            {/* Footer Prompt */}
            <div className="pt-2 text-center text-xs text-slate-500">
              Don&apos;t have an account yet?{" "}
              <Link href="/register" className="font-bold text-[#2F6F4E] hover:underline">
                Register Now →
              </Link>
            </div>
          </div>

          {/* Security Assurance footer pill */}
          <div className="mt-6 text-center flex items-center justify-center gap-2 text-slate-400 text-xs">
            <ShieldCheck className="w-4 h-4 text-[#2F6F4E]" />
            <span>256-Bit SSL Encrypted Social Commerce Protection</span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

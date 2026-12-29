"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  Mail,
  Send,
  KeyRound,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Clock,
} from "lucide-react";

function AdminLoginInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/admin/lighter";

  const [step, setStep] = useState<"credentials" | "otp">("credentials");
  const [email, setEmail] = useState("");
  const [telegramPhone, setTelegramPhone] = useState("");
  const [challengeId, setChallengeId] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [resendIn, setResendIn] = useState(0);

  // If already logged in with valid 3-day cookie, go straight to dashboard
  useEffect(() => {
    fetch("/api/admin-auth/session", { cache: "no-store" })
      .then((r) => {
        if (r.ok) router.replace(nextPath);
      })
      .catch(() => {});
  }, [router, nextPath]);

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => Math.max(0, s - 1)), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin-auth/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, telegramPhone }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || "Could not send verification code.");
      } else {
        setChallengeId(data.challengeId);
        setInfoMsg(data.message || "6-digit code sent to your Telegram.");
        setStep("otp");
        setResendIn(30);
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin-auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeId, code: otpCode }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || "Invalid verification code.");
      } else {
        router.replace(nextPath.startsWith("/admin") ? nextPath : "/admin/lighter");
      }
    } catch {
      setErrorMsg("Network error during verification.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F8F4] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md bg-white border border-[#DCE7D8] rounded-xl shadow-[0_24px_60px_-28px_rgba(15,47,42,0.18)] overflow-hidden">
        {/* Top Accent Header */}
        <div className="bg-[#0F2F2A] text-white p-7 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#2F6F4E] flex items-center justify-center font-black text-base">
                E
              </div>
              <div>
                <p className="font-extrabold text-sm tracking-tight leading-tight">
                  Elyqor Admin Console
                </p>
                <p className="text-[10px] text-emerald-200/80 uppercase tracking-widest">
                  Two-Step Telegram OTP
                </p>
              </div>
            </div>
            <ShieldCheck className="w-5 h-5 text-[#D9A441]" />
          </div>

          <p className="text-xs text-emerald-100/80 leading-relaxed pt-1">
            Only authorized Gmail & Telegram numbers can access this console. Sessions expire
            automatically every <strong className="text-white">3 days</strong>.
          </p>
        </div>

        {/* Form Area */}
        <div className="p-7 space-y-5">
          {errorMsg && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {infoMsg && (
            <div className="p-3 rounded-lg bg-[#F1F7ED] border border-[#2F6F4E]/25 text-[#2F6F4E] text-xs font-medium flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{infoMsg}</span>
            </div>
          )}

          {step === "credentials" ? (
            <form onSubmit={handleRequestOtp} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#0F2F2A] block mb-1.5">
                  Authorized Gmail Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@elyqor.com"
                    className="w-full bg-[#FAFCF9] border border-[#DCE7D8] rounded-lg pl-10 pr-3 py-2.5 text-sm text-[#0F2F2A] focus:outline-none focus:border-[#2F6F4E]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#0F2F2A] block mb-1.5">
                  Authorized Telegram Phone Number
                </label>
                <div className="relative">
                  <Send className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    required
                    type="tel"
                    value={telegramPhone}
                    onChange={(e) => setTelegramPhone(e.target.value)}
                    placeholder="017XX-XXXXXX"
                    className="w-full bg-[#FAFCF9] border border-[#DCE7D8] rounded-lg pl-10 pr-3 py-2.5 text-sm text-[#0F2F2A] focus:outline-none focus:border-[#2F6F4E]"
                  />
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  A 6-digit one-time login code will be sent to your Telegram.
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg bg-[#2F6F4E] hover:bg-[#0F2F2A] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition disabled:opacity-50"
              >
                <span>{loading ? "Sending Code..." : "Send Telegram Code"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#0F2F2A] block mb-1.5">
                  Enter 6-Digit Telegram Code
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    required
                    autoFocus
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    placeholder="000000"
                    className="w-full bg-[#FAFCF9] border border-[#DCE7D8] rounded-lg pl-10 pr-3 py-3 text-center text-xl font-mono font-bold tracking-[0.4em] text-[#0F2F2A] focus:outline-none focus:border-[#2F6F4E]"
                  />
                </div>
                <p className="text-[11px] text-slate-400 mt-1.5 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Code expires in 5 minutes · Session stays active for 3 days
                </p>
              </div>

              <button
                type="submit"
                disabled={loading || otpCode.length !== 6}
                className="w-full py-3 rounded-lg bg-[#0F2F2A] hover:bg-[#2F6F4E] text-white text-xs font-bold uppercase tracking-wider transition disabled:opacity-50"
              >
                {loading ? "Verifying..." : "Verify & Enter Dashboard"}
              </button>

              <div className="flex items-center justify-between text-xs pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setStep("credentials");
                    setOtpCode("");
                    setErrorMsg(null);
                    setInfoMsg(null);
                  }}
                  className="inline-flex items-center gap-1 text-slate-500 hover:text-[#0F2F2A] font-medium"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Change account
                </button>
                <button
                  type="button"
                  disabled={resendIn > 0 || loading}
                  onClick={handleRequestOtp}
                  className="text-[#2F6F4E] font-bold hover:underline disabled:text-slate-400 disabled:no-underline"
                >
                  {resendIn > 0 ? `Resend in ${resendIn}s` : "Resend Code"}
                </button>
              </div>
            </form>
          )}

          <div className="pt-4 border-t border-[#E6EFE2] flex items-center justify-between text-[11px] text-slate-400">
            <Link href="/" className="hover:text-[#2F6F4E] font-medium">
              ← Elyqor Storefront
            </Link>
            <Link href="/lighter" className="hover:text-[#2F6F4E] font-medium">
              Lighter Store →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F8F4] flex items-center justify-center text-xs text-slate-500">
          Loading secure login...
        </div>
      }
    >
      <AdminLoginInner />
    </Suspense>
  );
}

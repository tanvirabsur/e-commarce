import Link from "next/link";
import { Cookie, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Cookie & Tracking Policy | Elyqor Studio Bangladesh",
  description: "Information about how cookies, local storage, and session tokens are used on Elyqor Studio.",
};

export default function CookiePolicyPage() {
  const lastUpdated = "November 28, 2026";

  const cookieTypes = [
    {
      category: "Strictly Necessary",
      purpose: "Essential for site operation, persistent shopping bag drawer, checkout state, and secure JWT authentication tokens.",
      retention: "Session to 7 days",
      required: true,
    },
    {
      category: "Functional & Preferences",
      purpose: "Remembers your selected Bangladesh delivery district (for instant shipping fee calculation) and language preference.",
      retention: "30 days",
      required: false,
    },
    {
      category: "Performance & Analytics",
      purpose: "Anonymous telemetry on page load speeds, Core Web Vitals (LCP, CLS), and broken link prevention.",
      retention: "90 days",
      required: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFCF9] text-[#0F2F2A] flex flex-col font-sans selection:bg-[#2F6F4E] selection:text-white antialiased">
      <Navbar />

      <main className="flex-1 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-10 sm:py-16 space-y-12">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-[#E0E8E1] pb-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2F6F4E]">
            <Cookie className="w-4 h-4" />
            <span>Digital Storage & Telemetry</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F2F2A] uppercase font-serif sm:font-sans">
            Cookie Policy
          </h1>
          <p className="text-xs sm:text-sm text-[#556961] leading-relaxed">
            Effective: {lastUpdated} • Explaining how Elyqor uses cookies, local storage, and session security on our platform.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Body (8 cols) */}
          <div className="lg:col-span-8 space-y-10 text-xs sm:text-sm text-[#556961] leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                1. What Are Cookies?
              </h2>
              <p>
                Cookies and local browser storage are small text snippets stored on your device when you visit websites. They enable Elyqor to recognize your browser, retain items in your cart as you explore different artisan collections, and keep you securely logged into your account.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                2. Categories of Storage We Use
              </h2>
              <div className="space-y-3">
                {cookieTypes.map((ct, idx) => (
                  <div key={idx} className="bg-white border border-[#E0E8E1] p-4 rounded-xs space-y-1.5 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-xs text-[#0F2F2A]">{ct.category}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-xs ${ct.required ? "bg-[#0F2F2A] text-white" : "bg-[#F1F7ED] text-[#2F6F4E]"}`}>
                        {ct.required ? "Mandatory" : "Optional"}
                      </span>
                    </div>
                    <p className="text-xs text-[#556961]">{ct.purpose}</p>
                    <p className="text-[10px] text-gray-400">Duration: {ct.retention}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                3. How to Manage Cookies
              </h2>
              <p>
                You can configure your browser settings (Google Chrome, Safari, Mozilla Firefox, Microsoft Edge) to refuse cookies or notify you when a cookie is placed. Please note that disabling essential storage may prevent you from adding items to your shopping cart or completing online checkout.
              </p>
            </section>
          </div>

          {/* Sidebar (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#E3EAE4] p-6 rounded-xs space-y-4 shadow-2xs">
              <div className="w-10 h-10 rounded-xs bg-[#F1F7ED] text-[#2F6F4E] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-[#0F2F2A]">Zero Ad-Tracking</h3>
              <p className="text-xs text-[#556961] leading-relaxed">
                Elyqor does not deploy intrusive cross-site third-party advertising cookies or sell browser profiling data to third parties.
              </p>
            </div>

            <div className="bg-[#0F2F2A] text-white p-6 rounded-xs space-y-3 shadow-md text-xs">
              <h4 className="font-bold text-sm">Have Questions?</h4>
              <p className="text-white/75 leading-relaxed">
                Reach our technical compliance desk at:
              </p>
              <a href="mailto:privacy@elyqor.com" className="text-emerald-300 font-bold hover:underline block">
                privacy@elyqor.com
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

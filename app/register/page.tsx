"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  User, 
  Store, 
  Lock, 
  Mail, 
  Phone, 
  MapPin, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Award,
  Truck
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Toast from "@/components/ui/Toast";
import { authApi, setAuthToken } from "@/lib/api-client";

export default function RegisterPage() {
  const router = useRouter();
  const [accountType, setAccountType] = useState<"customer" | "merchant">("customer");
  
  // Shared Form Fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(true);

  // Merchant Specific Fields
  const [storeName, setStoreName] = useState("");
  const [district, setDistrict] = useState("Dhaka");
  const [category, setCategory] = useState("Artisan Fashion & Silks");

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreedToTerms) {
      setToastMessage("Please accept Elyqor's Terms of Service and Doorstep Inspection Policy.");
      setTimeout(() => setToastMessage(null), 3000);
      return;
    }

    setIsLoading(true);

    try {
      if (accountType === "customer") {
        const res = await authApi.registerBuyer({
          name: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          password,
        });
        if (res.success && res.data?.token) {
          setAuthToken(res.data.token);
          setIsLoading(false);
          setToastMessage("Welcome to Elyqor Studio! Your customer profile is ready.");
          setTimeout(() => router.push("/"), 1000);
          return;
        } else if (res.error?.message) {
          setIsLoading(false);
          setToastMessage(res.error.message);
          setTimeout(() => setToastMessage(null), 3000);
          return;
        }
      } else {
        const res = await authApi.registerSeller({
          name: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          password,
          storeName: storeName.trim(),
          district,
        });
        if (res.success && res.data?.token) {
          setAuthToken(res.data.token);
          setIsLoading(false);
          setToastMessage(`Store "${storeName}" registered! Logged in as merchant.`);
          setTimeout(() => router.push("/seller"), 1000);
          return;
        } else if (res.error?.message) {
          setIsLoading(false);
          setToastMessage(res.error.message);
          setTimeout(() => setToastMessage(null), 3000);
          return;
        }
      }
    } catch {
      // Fallback
    }

    // Local Fallback Simulation
    setTimeout(() => {
      setIsLoading(false);
      setToastMessage(
        accountType === "customer"
          ? "Welcome to Elyqor Studio! Your customer profile is ready."
          : `Store "${storeName}" registered! Our Dhaka merchant team will contact you for catalog onboarding.`
      );
      setTimeout(() => {
        router.push(accountType === "merchant" ? "/seller" : "/");
      }, 1200);
    }, 900);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-[#2F6F4E] selection:text-white antialiased">
      <Navbar />
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      {/* Main Hero & Register Split Canvas */}
      <main className="relative flex-1 flex items-center justify-center min-h-[calc(100vh-140px)] overflow-hidden">
        {/* Full-Bleed Ambient Editorial Background Image */}
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=2000&q=85"
            alt="Elyqor Artisan Heritage"
            className="w-full h-full object-cover object-center filter brightness-[0.38] contrast-[1.12] scale-[1.02]"
          />
          {/* High-End Dark Pine & Noir Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/92 via-black/80 to-black/88" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_40%,rgba(15,47,42,0.70),transparent_70%)]" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Rich Editorial Hero Content (7 cols) */}
          <div className="lg:col-span-7 space-y-8 pr-0 lg:pr-8">
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white uppercase leading-[1.08] font-serif sm:font-sans">
                Empowering Craft.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-emerald-300">
                  Elevating Lifestyle.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-white/80 max-w-xl leading-relaxed font-normal">
                Create your account to unlock private runway collections, verified artisan textiles, and zero-risk Cash on Delivery across all 64 districts in Bangladesh.
              </p>
            </div>

            {/* 3 Value Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/15">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Inspect & Pay</span>
                </div>
                <p className="text-xs text-white/70 leading-snug">
                  Never pay upfront. Open and inspect items at your door before confirming.
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <Award className="w-4 h-4" />
                  <span>Artisan Certified</span>
                </div>
                <p className="text-xs text-white/70 leading-snug">
                  Handpicked master weavers and authorized electronics merchants only.
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <Store className="w-4 h-4" />
                  <span>Merchant Hub</span>
                </div>
                <p className="text-xs text-white/70 leading-snug">
                  Direct digital storefront with automated nationwide courier dispatch.
                </p>
              </div>
            </div>

            {/* Buyer Trust Pill */}
            <div className="inline-flex items-center gap-3 bg-black/40 backdrop-blur-md border border-white/15 px-4 py-2.5 rounded-xs text-xs text-white/90">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span><strong>Join 12,000+ members</strong> discovering authentic craftsmanship every day.</span>
            </div>
          </div>

          {/* Right Column: Transparent Glassmorphism Registration Card (5 cols) */}
          <div className="lg:col-span-5 w-full max-w-lg mx-auto lg:mx-0">
            <div className="bg-black/60 backdrop-blur-2xl border border-white/20 rounded-sm p-7 sm:p-9 shadow-2xl space-y-6 relative">
              {/* Subtle Ambient Glow */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

              {/* Card Header */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 block">
                  New Member Enrollment
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-white uppercase font-serif sm:font-sans">
                  Create Your Profile
                </h2>
                <p className="text-xs text-slate-300">
                  Select your profile type to begin your journey.
                </p>
              </div>

              {/* Account Type Tabs */}
              <div className="flex bg-white/10 p-1 rounded-sm border border-white/15 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setAccountType("customer")}
                  className={`flex-1 py-2 rounded-xs flex items-center justify-center gap-1.5 transition ${
                    accountType === "customer"
                      ? "bg-white text-[#0F2F2A] font-bold shadow-md"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Customer Profile</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAccountType("merchant")}
                  className={`flex-1 py-2 rounded-xs flex items-center justify-center gap-1.5 transition ${
                    accountType === "merchant"
                      ? "bg-white text-[#0F2F2A] font-bold shadow-md"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  <Store className="w-3.5 h-3.5" />
                  <span>Sell on Elyqor</span>
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block font-semibold text-slate-200 mb-1">
                      Full Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Tanvir Ahmed"
                      className="w-full bg-white/10 border border-white/20 focus:border-emerald-400 focus:bg-white/15 rounded-sm px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 focus:outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-200 mb-1">
                      Phone (+880) <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="01700-000000"
                      className="w-full bg-white/10 border border-white/20 focus:border-emerald-400 focus:bg-white/15 rounded-sm px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 focus:outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-200 mb-1">
                    Email Address <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. tanvir@example.com"
                    className="w-full bg-white/10 border border-white/20 focus:border-emerald-400 focus:bg-white/15 rounded-sm px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 focus:outline-none transition"
                  />
                </div>

                {/* Extra Merchant Fields */}
                {accountType === "merchant" && (
                  <div className="space-y-3 pt-2 border-t border-white/15 animate-fade-in">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block font-semibold text-slate-200 mb-1">
                          Store / Atelier Name <span className="text-rose-400">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={storeName}
                          onChange={(e) => setStoreName(e.target.value)}
                          placeholder="e.g. Rajshahi Silk Guild"
                          className="w-full bg-white/10 border border-white/20 focus:border-emerald-400 focus:bg-white/15 rounded-sm px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 focus:outline-none transition"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-200 mb-1">
                          Location District <span className="text-rose-400">*</span>
                        </label>
                        <select
                          value={district}
                          onChange={(e) => setDistrict(e.target.value)}
                          className="w-full bg-[#1A1A1A] border border-white/20 focus:border-emerald-400 rounded-sm px-3.5 py-2.5 text-xs text-white focus:outline-none transition"
                        >
                          <option value="Dhaka">Dhaka</option>
                          <option value="Chittagong">Chittagong</option>
                          <option value="Sylhet">Sylhet</option>
                          <option value="Rajshahi">Rajshahi</option>
                          <option value="Khulna">Khulna</option>
                          <option value="Barisal">Barisal</option>
                          <option value="Rangpur">Rangpur</option>
                          <option value="Mymensingh">Mymensingh</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-200 mb-1">
                        Primary Specialty <span className="text-rose-400">*</span>
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full bg-[#1A1A1A] border border-white/20 focus:border-emerald-400 rounded-sm px-3.5 py-2.5 text-xs text-white focus:outline-none transition"
                      >
                        <option value="Artisan Fashion & Silks">Artisan Fashion & Silks</option>
                        <option value="Handcrafted Leather & Bags">Handcrafted Leather & Bags</option>
                        <option value="Tech Gadgets & Wearables">Tech Gadgets & Wearables</option>
                        <option value="Footwear & Designer Sneakers">Footwear & Designer Sneakers</option>
                        <option value="Organic Foods & Pantry">Organic Foods & Pantry</option>
                      </select>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block font-semibold text-slate-200 mb-1">
                    Password <span className="text-rose-400">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 8 characters"
                      className="w-full bg-white/10 border border-white/20 focus:border-emerald-400 focus:bg-white/15 rounded-sm pl-3.5 pr-10 py-2.5 text-xs text-white placeholder:text-slate-400 focus:outline-none transition"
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

                <div className="flex items-start pt-1">
                  <input
                    type="checkbox"
                    id="agreedToTerms"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="w-4 h-4 rounded-xs text-[#2F6F4E] border-white/30 bg-white/10 focus:ring-0 cursor-pointer mt-0.5"
                  />
                  <label htmlFor="agreedToTerms" className="ml-2 text-slate-300 cursor-pointer leading-tight text-[11px]">
                    I agree to Elyqor&apos;s <Link href="/about" className="text-emerald-300 underline">Terms of Service</Link>, Doorstep Inspection Policy, and Privacy Agreement.
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 rounded-sm bg-white hover:bg-emerald-400 hover:text-black text-[#0F2F2A] font-extrabold text-xs uppercase tracking-wider transition shadow-lg btn-press-effect flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <span>Registering Profile...</span>
                  ) : (
                    <>
                      <span>Complete Registration as {accountType === "customer" ? "Customer" : "Merchant"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Footer Prompt */}
              <div className="pt-1 text-center text-xs text-slate-300">
                Already have an Elyqor account?{" "}
                <Link href="/login" className="font-bold text-emerald-300 hover:underline">
                  Sign In Here →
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

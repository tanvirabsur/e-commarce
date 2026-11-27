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
  Check
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Toast from "@/components/ui/Toast";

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreedToTerms) {
      setToastMessage("Please accept Elyqor's Terms of Service and Buyer Inspection Policy.");
      setTimeout(() => setToastMessage(null), 3000);
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setToastMessage(
        accountType === "customer"
          ? "Account registered successfully! Welcome to Elyqor Studio."
          : `Merchant store "${storeName}" registered! Our onboarding team will verify your catalog.`
      );
      setTimeout(() => {
        router.push(accountType === "merchant" ? "/seller" : "/");
      }, 1500);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#FAFCF9] text-[#0F2F2A] flex flex-col font-sans selection:bg-[#2F6F4E] selection:text-white antialiased">
      <Navbar />
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      <main className="flex-1 flex items-center justify-center py-12 sm:py-20 px-4 sm:px-6">
        <div className="w-full max-w-lg">
          {/* Card Container */}
          <div className="bg-white rounded-xl border border-slate-200/90 shadow-sm p-6 sm:p-9 space-y-6">
            {/* Header */}
            <div className="text-center space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#2F6F4E] block">
                Create New Profile
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F2F2A] tracking-tight font-serif sm:font-sans">
                Join Elyqor Studio
              </h1>
              <p className="text-xs text-slate-500">
                Experience verified artisan luxury or build your merchant presence in Bangladesh.
              </p>
            </div>

            {/* Account Type Tabs */}
            <div className="flex bg-[#F4F5F7] p-1 rounded-lg border border-slate-200/80 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setAccountType("customer")}
                className={`flex-1 py-2 rounded-md flex items-center justify-center gap-1.5 transition ${
                  accountType === "customer"
                    ? "bg-white text-[#0F2F2A] shadow-xs font-bold"
                    : "text-slate-500 hover:text-[#0F2F2A]"
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>Customer Profile</span>
              </button>
              <button
                type="button"
                onClick={() => setAccountType("merchant")}
                className={`flex-1 py-2 rounded-md flex items-center justify-center gap-1.5 transition ${
                  accountType === "merchant"
                    ? "bg-white text-[#0F2F2A] shadow-xs font-bold"
                    : "text-slate-500 hover:text-[#0F2F2A]"
                }`}
              >
                <Store className="w-3.5 h-3.5" />
                <span>Sell on Elyqor</span>
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Tanvir Ahmed"
                    className="w-full bg-[#F4F5F7] border border-slate-200 focus:border-[#0F2F2A] focus:bg-white rounded-md px-3.5 py-2.5 text-xs text-[#0F2F2A] focus:outline-none transition"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+880 1700-000000"
                    className="w-full bg-[#F4F5F7] border border-slate-200 focus:border-[#0F2F2A] focus:bg-white rounded-md px-3.5 py-2.5 text-xs text-[#0F2F2A] focus:outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. tanvir@elyqor.com"
                  className="w-full bg-[#F4F5F7] border border-slate-200 focus:border-[#0F2F2A] focus:bg-white rounded-md px-3.5 py-2.5 text-xs text-[#0F2F2A] focus:outline-none transition"
                />
              </div>

              {/* Extra Merchant Fields */}
              {accountType === "merchant" && (
                <div className="space-y-4 pt-2 border-t border-slate-100">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Store / Brand Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={storeName}
                        onChange={(e) => setStoreName(e.target.value)}
                        placeholder="e.g. Jamdani Craft Studio"
                        className="w-full bg-[#F4F5F7] border border-slate-200 focus:border-[#0F2F2A] focus:bg-white rounded-md px-3.5 py-2.5 text-xs text-[#0F2F2A] focus:outline-none transition"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Headquarters District <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        className="w-full bg-[#F4F5F7] border border-slate-200 focus:border-[#0F2F2A] focus:bg-white rounded-md px-3.5 py-2.5 text-xs text-[#0F2F2A] focus:outline-none transition"
                      >
                        <option>Dhaka</option>
                        <option>Chittagong</option>
                        <option>Sylhet</option>
                        <option>Rajshahi</option>
                        <option>Khulna</option>
                        <option>Barisal</option>
                        <option>Rangpur</option>
                        <option>Mymensingh</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Primary Product Category <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-[#F4F5F7] border border-slate-200 focus:border-[#0F2F2A] focus:bg-white rounded-md px-3.5 py-2.5 text-xs text-[#0F2F2A] focus:outline-none transition"
                    >
                      <option>Artisan Fashion & Silks</option>
                      <option>Handcrafted Leather & Bags</option>
                      <option>Tech Gadgets & Wearables</option>
                      <option>Footwear & Designer Sneakers</option>
                      <option>Organic Foods & Pantry</option>
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Create Password <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full bg-[#F4F5F7] border border-slate-200 focus:border-[#0F2F2A] focus:bg-white rounded-md pl-3.5 pr-10 py-2.5 text-xs text-[#0F2F2A] focus:outline-none transition"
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

              <div className="flex items-start pt-1">
                <input
                  type="checkbox"
                  id="agreedToTerms"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="w-4 h-4 rounded text-[#2F6F4E] border-slate-300 focus:ring-0 cursor-pointer mt-0.5"
                />
                <label htmlFor="agreedToTerms" className="ml-2 text-slate-600 cursor-pointer leading-tight">
                  I agree to Elyqor&apos;s <Link href="/contact" className="text-[#2F6F4E] underline">Terms of Service</Link>, Doorstep Inspection Policy, and Privacy Agreement.
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 rounded-md bg-[#0F2F2A] hover:bg-[#2F6F4E] text-white font-bold text-xs uppercase tracking-wider transition shadow-md btn-press-effect flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <span>Registering Account...</span>
                ) : (
                  <>
                    <span>Create {accountType === "customer" ? "Customer Account" : "Merchant Account"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>

            {/* Footer Prompt */}
            <div className="pt-2 text-center text-xs text-slate-500">
              Already have an Elyqor account?{" "}
              <Link href="/login" className="font-bold text-[#2F6F4E] hover:underline">
                Sign In →
              </Link>
            </div>
          </div>

          {/* Security badge */}
          <div className="mt-6 text-center flex items-center justify-center gap-2 text-slate-400 text-xs">
            <ShieldCheck className="w-4 h-4 text-[#2F6F4E]" />
            <span>Encrypted Social Commerce Infrastructure for Bangladesh</span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

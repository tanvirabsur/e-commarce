import Link from "next/link";
import { ShieldCheck, Lock, Eye, FileText, ArrowRight, Mail } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Privacy Policy | Elyqor Studio Bangladesh",
  description: "Learn how Elyqor protects your personal information, delivery addresses, and payment data across Bangladesh.",
};

export default function PrivacyPolicyPage() {
  const lastUpdated = "November 28, 2026";

  return (
    <div className="min-h-screen bg-[#FAFCF9] text-[#0F2F2A] flex flex-col font-sans selection:bg-[#2F6F4E] selection:text-white antialiased">
      <Navbar />

      <main className="flex-1 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-10 sm:py-16 space-y-12">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-[#E0E8E1] pb-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2F6F4E]">
            <ShieldCheck className="w-4 h-4" />
            <span>Trust & Data Protection</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F2F2A] uppercase font-serif sm:font-sans">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-[#556961] leading-relaxed">
            Effective Date: {lastUpdated} • Applicable to all buyers, visitors, and merchant partners on Elyqor Marketplace across Bangladesh.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Policy Body (8 cols) */}
          <div className="lg:col-span-8 space-y-10 text-xs sm:text-sm text-[#556961] leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                1. Introduction & Overview
              </h2>
              <p>
                Elyqor Studio (&quot;Elyqor&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates a multi-vendor social commerce marketplace dedicated to connecting conscious buyers with certified Bangladeshi artisans and merchants. We value your trust and are committed to safeguarding your personal data in accordance with applicable laws of the People&apos;s Republic of Bangladesh.
              </p>
              <p>
                This Privacy Policy explains what personal information we collect, how it is used to deliver your orders, and how we protect your confidentiality when using our storefront, AI Personal Shopper, and order tracking services.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                2. Information We Collect
              </h2>
              <p>When you browse or purchase from Elyqor, we collect the following categories of information:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>Contact & Delivery Details:</strong> Full name, active phone number (for courier OTP & rider coordination), full delivery address, district, and optional alternative phone.
                </li>
                <li>
                  <strong>Order & Payment Preferences:</strong> Items purchased, order value in BDT (৳), preferred payment method (Cash on Delivery, bKash, Nagad, Visa, Mastercard). We never store your full credit card credentials or banking passwords.
                </li>
                <li>
                  <strong>Styling Briefs & Chat History:</strong> When interacting with our AI Personal Shopper, text queries (budget, preferred colors, garment sizes) are processed to curate relevant product suggestions.
                </li>
                <li>
                  <strong>Technical Data:</strong> Device type, approximate city-level IP location (used exclusively to suggest accurate district delivery charges), and browser cookies.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                3. How We Use Your Data
              </h2>
              <p>Your information is collected strictly to provide a seamless social commerce experience:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="bg-white border border-[#E0E8E1] p-3.5 rounded-xs space-y-1">
                  <h4 className="font-bold text-xs text-[#0F2F2A]">Doorstep Fulfillment</h4>
                  <p className="text-[11px] text-[#556961]">To route your parcel to certified couriers and ensure doorstep open-box inspection.</p>
                </div>
                <div className="bg-white border border-[#E0E8E1] p-3.5 rounded-xs space-y-1">
                  <h4 className="font-bold text-xs text-[#0F2F2A]">Order Notifications</h4>
                  <p className="text-[11px] text-[#556961]">SMS alerts containing live tracking numbers (e.g. Steadfast / Pathao consignment codes).</p>
                </div>
                <div className="bg-white border border-[#E0E8E1] p-3.5 rounded-xs space-y-1">
                  <h4 className="font-bold text-xs text-[#0F2F2A]">Fraud Prevention</h4>
                  <p className="text-[11px] text-[#556961]">Protecting merchants against fake orders and ensuring verified authentic reviews.</p>
                </div>
                <div className="bg-white border border-[#E0E8E1] p-3.5 rounded-xs space-y-1">
                  <h4 className="font-bold text-xs text-[#0F2F2A]">Concierge Support</h4>
                  <p className="text-[11px] text-[#556961]">Resolving 7-day size exchanges, returns, and inspection inquiries.</p>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                4. Third-Party Data Sharing & Courier Partners
              </h2>
              <p>
                <strong>We do not sell, rent, or trade your personal data to marketing brokers.</strong> Your details are only shared with necessary fulfillment partners:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>Authorized Couriers:</strong> Steadfast Express, Pathao Logistics, RedX, and Paperfly receive only your recipient name, phone, delivery address, and COD collection amount.
                </li>
                <li>
                  <strong>Verified Merchant Ateliers:</strong> Sellers receive necessary customer delivery specs to pack items and apply the Elyqor 7-point quality inspection badge.
                </li>
                <li>
                  <strong>Payment Gateways:</strong> Secure MFS aggregators (bKash, Nagad, SSLCommerz) handle encrypted transaction verification.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                5. Data Security & Storage
              </h2>
              <p>
                All data transfers between your browser and Elyqor are encrypted using 256-bit SSL/TLS protocol. Backend databases are safeguarded with strict role-based access control (RBAC), ensuring only authorized personnel access sensitive fulfillment information.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                6. Your Privacy Rights & Contact
              </h2>
              <p>
                You have the right to request a copy of your stored personal details, update your delivery address, or request account deactivation. For any privacy-related questions:
              </p>
              <div className="p-4 bg-white border border-[#E0E8E1] rounded-xs text-xs space-y-1">
                <p className="font-bold text-[#0F2F2A]">Elyqor Privacy & Compliance Officer</p>
                <p>Email: <a href="mailto:privacy@elyqor.com" className="text-[#2F6F4E] underline">privacy@elyqor.com</a></p>
                <p>Helpline: +880 1800-ELYQOR (Sunday to Thursday, 9:00 AM – 7:00 PM BST)</p>
                <p>Head Office: Level 4, Gulshan-1 Studio Enclave, Dhaka 1212, Bangladesh</p>
              </div>
            </section>
          </div>

          {/* Sidebar Highlights (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#E3EAE4] p-6 rounded-xs space-y-4 shadow-2xs">
              <div className="w-10 h-10 rounded-xs bg-[#F1F7ED] text-[#2F6F4E] flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-[#0F2F2A]">Our Privacy Pledges</h3>
              <ul className="space-y-2.5 text-xs text-[#556961]">
                <li className="flex items-start gap-2">
                  <span className="text-[#2F6F4E] font-bold">✓</span>
                  <span>Zero selling of phone numbers or email addresses</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2F6F4E] font-bold">✓</span>
                  <span>Only authorized couriers receive delivery details</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2F6F4E] font-bold">✓</span>
                  <span>Full doorstep open-box inspection before payment</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2F6F4E] font-bold">✓</span>
                  <span>Bank-grade 256-bit SSL encryption everywhere</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#0F2F2A] text-white p-6 rounded-xs space-y-3 shadow-md">
              <h4 className="font-bold text-sm">Related Policies</h4>
              <p className="text-xs text-white/75 leading-relaxed">
                Review our terms of service, returns policy, and doorstep inspection guidelines.
              </p>
              <div className="space-y-2 pt-1 text-xs">
                <Link href="/terms-of-service" className="flex items-center justify-between text-emerald-300 hover:underline">
                  <span>Terms of Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link href="/returns" className="flex items-center justify-between text-emerald-300 hover:underline">
                  <span>7-Day Return Policy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link href="/inspection-guarantee" className="flex items-center justify-between text-emerald-300 hover:underline">
                  <span>Inspection Guarantee</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link href="/shipping-policy" className="flex items-center justify-between text-emerald-300 hover:underline">
                  <span>Shipping & Delivery Policy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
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

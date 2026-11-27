"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageSquare, 
  ShieldCheck, 
  Truck, 
  Send,
  HelpCircle,
  ChevronDown
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Toast from "@/components/ui/Toast";
import CartDrawer, { CartItem } from "@/components/ui/CartDrawer";

export default function ContactPage() {
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Form State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiryType, setInquiryType] = useState("Order & Delivery Tracking");
  const [orderNumber, setOrderNumber] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !message) return;

    setSubmitted(true);
    setToastMessage("Thank you! Your inquiry has been dispatched to Elyqor Concierge.");
    setTimeout(() => setToastMessage(null), 4000);
  };

  const faqs = [
    {
      q: "How does Cash on Delivery (COD) inspection work in Bangladesh?",
      a: "With Elyqor's 100% inspection guarantee, our courier partner allows you to inspect the outer seal and item authenticity at your doorstep before handing over payment. If anything doesn't match your order, you can refuse it on the spot with zero hassle."
    },
    {
      q: "What is the standard delivery timeframe for Dhaka and outside Dhaka?",
      a: "Orders inside Dhaka metropolitan area are delivered within 24 to 48 hours. Deliveries across Chittagong, Sylhet, Rajshahi, Khulna, and all other 64 districts typically arrive within 48 to 72 hours via our verified express logistics network."
    },
    {
      q: "How can I become an approved Elyqor artisan or merchant?",
      a: "We handpick merchants with proven craft quality or authorized tech credentials. You can apply directly through our Merchant Hub at /seller by providing your Trade License or National ID and catalog preview."
    },
    {
      q: "What is Elyqor's 7-Day return policy?",
      a: "If an item arrives damaged, defective, or incorrect, notify our Concierge team within 7 days of delivery. We arrange complimentary doorstep pickup and initiate an immediate replacement or full refund."
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAFCF9] text-[#0F2F2A] flex flex-col font-sans selection:bg-[#2F6F4E] selection:text-white antialiased">
      {/* Global Navigation */}
      <Navbar
        onOpenCart={() => setCartOpen(true)}
        cartCount={cartItems.reduce((a, b) => a + b.qty, 0)}
        cartTotal={cartItems.reduce((a, b) => a + b.price * b.qty, 0)}
      />

      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
      />

      <main className="flex-1 w-full">
        {/* Page Hero Header */}
        <div className="bg-[#0F2F2A] text-white py-14 sm:py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(136,176,75,0.25),transparent_70%)] pointer-events-none" />
          
          <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 relative z-10 space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#88B04B] font-bold block">
              Elyqor Concierge & Care
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight uppercase font-serif sm:font-sans">
              Contact Us
            </h1>
            <p className="text-xs sm:text-base text-white/80 max-w-2xl leading-relaxed">
              Have an inquiry about an artisan order, merchant partnership, or custom tailoring? Our dedicated Dhaka concierge team is here to assist you 7 days a week.
            </p>
          </div>
        </div>

        {/* 3 Contact Pillar Cards */}
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 -mt-8 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1: Customer Helpline */}
            <div className="bg-white rounded-lg p-6 border border-slate-200/90 shadow-sm flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-md bg-[#F1F7ED] text-[#2F6F4E] flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#0F2F2A]">Customer Helpline</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Instant telephone & WhatsApp support</p>
                </div>
                <div className="space-y-1 pt-1 text-xs">
                  <p className="font-bold text-[#0F2F2A] text-base">+880 9612-000000</p>
                  <p className="text-slate-500 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#2F6F4E]" />
                    <span>9:00 AM – 10:00 PM (Daily)</span>
                  </p>
                </div>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100">
                <a
                  href="tel:+8809612000000"
                  className="text-xs font-bold text-[#2F6F4E] hover:underline"
                >
                  Call Now →
                </a>
              </div>
            </div>

            {/* Card 2: Email Support */}
            <div className="bg-white rounded-lg p-6 border border-slate-200/90 shadow-sm flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-md bg-[#F1F7ED] text-[#2F6F4E] flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#0F2F2A]">Official Concierge Email</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Prompt responses for orders and verification</p>
                </div>
                <div className="space-y-1 pt-1 text-xs">
                  <p className="font-bold text-[#0F2F2A] text-sm">support@elyqor.com</p>
                  <p className="text-slate-500">Typical response time: Under 2 hours</p>
                </div>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100">
                <a
                  href="mailto:support@elyqor.com"
                  className="text-xs font-bold text-[#2F6F4E] hover:underline"
                >
                  Send Email →
                </a>
              </div>
            </div>

            {/* Card 3: Experience Center */}
            <div className="bg-white rounded-lg p-6 border border-slate-200/90 shadow-sm flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-md bg-[#F1F7ED] text-[#2F6F4E] flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#0F2F2A]">Studio Experience Center</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Dhaka Corporate & Merchant Desk</p>
                </div>
                <div className="space-y-1 pt-1 text-xs text-slate-600">
                  <p className="font-semibold text-[#0F2F2A]">Level 6, Navana Tower, Gulshan-2</p>
                  <p className="text-slate-500">Dhaka-1212, Bangladesh</p>
                </div>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100">
                <span className="text-xs text-slate-400">By appointment for merchant partners</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid: Interactive Form & Trust Pillars */}
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Form Column (7 Cols) */}
            <div className="lg:col-span-7 bg-white rounded-xl p-6 sm:p-10 border border-slate-200/90 shadow-xs">
              <div className="mb-8">
                <span className="text-xs uppercase font-bold text-[#2F6F4E] tracking-wider block">
                  Send A Direct Message
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2F2A] mt-1">
                  How can our concierge help you?
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Fill in your details below and an Elyqor representative will respond shortly.
                </p>
              </div>

              {submitted ? (
                <div className="bg-[#F1F7ED] border border-[#2F6F4E]/30 rounded-lg p-8 text-center space-y-4 animate-fade-in">
                  <div className="w-12 h-12 rounded-full bg-[#2F6F4E] text-white flex items-center justify-center mx-auto">
                    <Send className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0F2F2A]">Inquiry Successfully Received!</h3>
                  <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, {fullName}. Our customer support team has received your inquiry regarding &quot;{inquiryType}&quot;. A confirmation email has been dispatched to {email}.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setMessage("");
                    }}
                    className="text-xs font-bold text-[#2F6F4E] hover:underline pt-2"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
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
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. tanvir@example.com"
                        className="w-full bg-[#F4F5F7] border border-slate-200 focus:border-[#0F2F2A] focus:bg-white rounded-md px-3.5 py-2.5 text-xs text-[#0F2F2A] focus:outline-none transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Phone Number (Optional)
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +880 1712-345678"
                        className="w-full bg-[#F4F5F7] border border-slate-200 focus:border-[#0F2F2A] focus:bg-white rounded-md px-3.5 py-2.5 text-xs text-[#0F2F2A] focus:outline-none transition"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Inquiry Topic <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className="w-full bg-[#F4F5F7] border border-slate-200 focus:border-[#0F2F2A] focus:bg-white rounded-md px-3.5 py-2.5 text-xs text-[#0F2F2A] focus:outline-none transition"
                      >
                        <option>Order & Delivery Tracking</option>
                        <option>Cash on Delivery & Payment Guarantee</option>
                        <option>Merchant Onboarding & Partnership</option>
                        <option>Product Return or Exchange</option>
                        <option>Corporate Bulk & VIP Gifting</option>
                        <option>Other General Feedback</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Order Reference ID (Optional)
                    </label>
                    <input
                      type="text"
                      value={orderNumber}
                      onChange={(e) => setOrderNumber(e.target.value)}
                      placeholder="e.g. ORD-2026-8941"
                      className="w-full bg-[#F4F5F7] border border-slate-200 focus:border-[#0F2F2A] focus:bg-white rounded-md px-3.5 py-2.5 text-xs text-[#0F2F2A] focus:outline-none transition font-mono"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Your Message <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your inquiry, order query, or question in detail..."
                      className="w-full bg-[#F4F5F7] border border-slate-200 focus:border-[#0F2F2A] focus:bg-white rounded-md px-3.5 py-2.5 text-xs text-[#0F2F2A] focus:outline-none transition resize-y"
                    ></textarea>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-8 py-3.5 rounded-md bg-[#0F2F2A] hover:bg-[#2F6F4E] text-white font-bold text-xs uppercase tracking-wider transition shadow-md btn-press-effect flex items-center justify-center gap-2"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Inquiry to Concierge</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Sidebar Column: Guarantees & FAQs (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              {/* Trust Guarantees Box */}
              <div className="bg-[#F1F7ED] border border-[#2F6F4E]/30 rounded-xl p-6 space-y-4">
                <h3 className="font-bold text-sm text-[#0F2F2A] flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#2F6F4E]" />
                  <span>The Elyqor Buyer Assurance</span>
                </h3>
                <ul className="space-y-3 text-xs text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <Truck className="w-4 h-4 text-[#2F6F4E] shrink-0 mt-0.5" />
                    <span><strong>Doorstep COD Inspection:</strong> Open and verify packaging before payment across Bangladesh.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#2F6F4E] shrink-0 mt-0.5" />
                    <span><strong>100% Verified Merchants:</strong> Every seller undergoes trade verification and quality checks.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MessageSquare className="w-4 h-4 text-[#2F6F4E] shrink-0 mt-0.5" />
                    <span><strong>Concierge Escalation:</strong> Direct phone mediation for any courier or merchant dispute.</span>
                  </li>
                </ul>
              </div>

              {/* FAQ Accordion */}
              <div className="bg-white rounded-xl p-6 border border-slate-200/90 shadow-xs space-y-4">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-[#2F6F4E]" />
                  <h3 className="font-bold text-sm text-[#0F2F2A]">Frequently Asked Questions</h3>
                </div>

                <div className="divide-y divide-slate-100 text-xs">
                  {faqs.map((faq, idx) => (
                    <div key={idx} className="py-3">
                      <button
                        onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                        className="w-full flex items-center justify-between text-left font-bold text-[#0F2F2A] hover:text-[#2F6F4E] transition gap-2"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${openFaq === idx ? "rotate-180" : ""}`} />
                      </button>
                      {openFaq === idx && (
                        <p className="mt-2 text-slate-600 leading-relaxed font-normal animate-fade-in">
                          {faq.a}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

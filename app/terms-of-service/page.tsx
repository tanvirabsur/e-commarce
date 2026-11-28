import Link from "next/link";
import { FileText, CheckCircle2, ShieldCheck, Scale, ArrowRight, AlertTriangle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Terms of Service | Elyqor Studio Bangladesh",
  description: "Marketplace terms, ordering rules, Cash on Delivery obligations, and user agreements for Elyqor Studio.",
};

export default function TermsOfServicePage() {
  const lastUpdated = "November 28, 2026";

  return (
    <div className="min-h-screen bg-[#FAFCF9] text-[#0F2F2A] flex flex-col font-sans selection:bg-[#2F6F4E] selection:text-white antialiased">
      <Navbar />

      <main className="flex-1 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-10 sm:py-16 space-y-12">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-[#E0E8E1] pb-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2F6F4E]">
            <Scale className="w-4 h-4" />
            <span>Legal Agreement & Standards</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F2F2A] uppercase font-serif sm:font-sans">
            Terms of Service
          </h1>
          <p className="text-xs sm:text-sm text-[#556961] leading-relaxed">
            Last Updated: {lastUpdated} • Please read these terms carefully before placing orders or operating a merchant shop on Elyqor.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Body (8 cols) */}
          <div className="lg:col-span-8 space-y-10 text-xs sm:text-sm text-[#556961] leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing, browsing, or using Elyqor Studio (website, mobile platforms, API, and associated services), you agree to be bound by these Terms of Service. If you do not agree with any portion of these terms, please refrain from using our marketplace.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                2. Marketplace Role & Structure
              </h2>
              <p>
                Elyqor is a curated multi-vendor social commerce marketplace. Independent ateliers, social media entrepreneurs, and certified manufacturers (&quot;Merchants&quot;) showcase their authentic creations on our platform.
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>Quality Audits:</strong> Elyqor inspects merchant credentials and requires products to pass our 7-point physical inspection protocol before publication.
                </li>
                <li>
                  <strong>Fulfillment:</strong> Merchants pack goods according to Elyqor quality standards, and verified courier partners (Steadfast, Pathao, RedX) handle nationwide transit.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                3. Pricing, Orders & Cash on Delivery (COD)
              </h2>
              <p>
                All prices are displayed in <strong>Bangladeshi Taka (BDT / ৳)</strong>. We reserve the right to correct typographical pricing errors before shipment.
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>Doorstep Inspection Rule:</strong> On Cash on Delivery orders, customers are entitled to open the package and inspect the physical condition of the product before paying the courier rider.
                </li>
                <li>
                  <strong>Refusal of Delivery:</strong> If an item is damaged or incorrect upon inspection, the customer may return it to the rider without penalty.
                </li>
                <li>
                  <strong>Spam / Fraudulent Orders:</strong> Repeatedly ordering with fake contact details or refusing verified shipments without inspection will result in phone number blacklisting across our delivery network.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                4. Shipping Fees & Delivery Timelines
              </h2>
              <p>
                Standard transit times are 24–48 hours for Dhaka Metro and 48–72 hours for all other districts across Bangladesh. Delivery fees are calculated dynamically based on regional delivery zones (e.g. ৳60 in Dhaka, ৳110 in Chittagong/Sylhet, ৳130 for remote upazilas). Orders exceeding ৳3,000 receive complimentary free delivery.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                5. 7-Day Returns & Exchanges
              </h2>
              <p>
                Products are eligible for exchange or refund within <strong>7 calendar days</strong> from delivery if unwashed, unworn, and accompanied by original packaging and tags. Perishable groceries (e.g., opened organic honey jars) and custom-tailored garments are non-returnable unless defective on arrival.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                6. Intellectual Property & Counterfeits
              </h2>
              <p>
                Elyqor enforces a zero-tolerance policy against counterfeit merchandise. Merchants representing replica brand items as authentic face immediate store suspension and legal escalation under Bangladesh Consumer Rights Protection Act, 2009.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                7. Dispute Resolution & Jurisdiction
              </h2>
              <p>
                These terms are governed by the laws of Bangladesh. Any disputes that cannot be settled amicably through our Concierge Helpline shall be subject to the exclusive jurisdiction of the courts of Dhaka, Bangladesh.
              </p>
            </section>
          </div>

          {/* Sidebar Info (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#E3EAE4] p-6 rounded-xs space-y-4 shadow-2xs">
              <div className="w-10 h-10 rounded-xs bg-[#F1F7ED] text-[#2F6F4E] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-[#0F2F2A]">Buyer Guarantees</h3>
              <ul className="space-y-2.5 text-xs text-[#556961]">
                <li className="flex items-start gap-2">
                  <span className="text-[#2F6F4E] font-bold">✓</span>
                  <span>100% Genuine Artisan Verification</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2F6F4E] font-bold">✓</span>
                  <span>Open-Box Doorstep Inspection</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2F6F4E] font-bold">✓</span>
                  <span>7-Day Return and Exchange</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2F6F4E] font-bold">✓</span>
                  <span>Transparent BDT Pricing (No hidden fees)</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#0F2F2A] text-white p-6 rounded-xs space-y-3 shadow-md">
              <h4 className="font-bold text-sm">Need Help Understanding?</h4>
              <p className="text-xs text-white/75 leading-relaxed">
                Our Dhaka legal and concierge team is available to explain our terms and assist with your shopping experience.
              </p>
              <div className="pt-2 text-xs">
                <a href="mailto:legal@elyqor.com" className="text-emerald-300 font-bold hover:underline block">
                  legal@elyqor.com
                </a>
                <span className="text-white/60 text-[11px]">+880 1800-ELYQOR</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

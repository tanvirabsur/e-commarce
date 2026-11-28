import Link from "next/link";
import { Store, ShieldCheck, CheckCircle2, Award, ArrowRight, AlertTriangle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Merchant Code of Conduct & Seller Policy | Elyqor Studio",
  description: "Standards, authenticity requirements, commission structure, and fulfillment guidelines for verified Elyqor merchants.",
};

export default function MerchantPolicyPage() {
  const lastUpdated = "November 28, 2026";

  return (
    <div className="min-h-screen bg-[#FAFCF9] text-[#0F2F2A] flex flex-col font-sans selection:bg-[#2F6F4E] selection:text-white antialiased">
      <Navbar />

      <main className="flex-1 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-10 sm:py-16 space-y-12">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-[#E0E8E1] pb-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2F6F4E]">
            <Store className="w-4 h-4" />
            <span>Merchant Governance & Quality Standards</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F2F2A] uppercase font-serif sm:font-sans">
            Merchant Code of Conduct
          </h1>
          <p className="text-xs sm:text-sm text-[#556961] leading-relaxed">
            Effective: {lastUpdated} • Binding operational agreement for all verified ateliers, manufacturers, and social sellers operating on Elyqor.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Body (8 cols) */}
          <div className="lg:col-span-8 space-y-10 text-xs sm:text-sm text-[#556961] leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                1. Merchant Mission & Philosophy
              </h2>
              <p>
                Elyqor Studio exists to elevate genuine Bangladeshi creators, weavers, ateliers, and independent technology merchants. Every seller accepted onto our marketplace is a custodian of authentic craftsmanship. To maintain buyer trust nationwide, all merchants must strictly adhere to this Code of Conduct.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                2. Mandatory Product Authenticity
              </h2>
              <p>
                Sellers are legally and contractually responsible for the authenticity of every listing:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>Handloom Textiles:</strong> Items labeled &quot;Rajshahi Silk&quot;, &quot;Jamdani&quot;, or &quot;Khadi&quot; must be 100% genuine handloom or powerloom as accurately specified. Misrepresenting synthetic polyester as pure mulberry silk is strictly prohibited.
                </li>
                <li>
                  <strong>Leather & Accessories:</strong> Must state whether material is genuine full-grain leather, split leather, or vegan PU leather.
                </li>
                <li>
                  <strong>Tech Wearables & Gadgets:</strong> Must be original devices with functional warranty coverage and accurate hardware specifications.
                </li>
                <li>
                  <strong>Counterfeits:</strong> Listing counterfeit or fake replica items will result in immediate store termination and forfeiture of escrow earnings.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                3. 24-Hour Dispatch SLA
              </h2>
              <p>
                To uphold our delivery promises across 64 districts, merchants must prepare, pack, and hand over confirmed orders to our assigned courier hubs within <strong>24 business hours</strong>. Failure to fulfill orders repeatedly within this SLA affects merchant search rank and verified tier status.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                4. Packaging & Quality Seal Guidelines
              </h2>
              <p>
                Merchants must follow Elyqor-certified packing standards:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Items must be clean, odorless, and neatly folded or secured with bubble wrap.</li>
                <li>The official Elyqor Quality Audit holographic sticker must be affixed to the outer flyer.</li>
                <li>A clear invoice stating the product name, variant/size, and exact Cash on Delivery amount in BDT must be included.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                5. Transparent Commission & Escrow Payouts
              </h2>
              <p>
                Elyqor charges a standard <strong>10% marketplace commission</strong> on completed sales. All customer Cash on Delivery and online payments are securely escrowed and disbursed to the merchant&apos;s bank or bKash business account on a weekly cycle upon delivery completion.
              </p>
            </section>
          </div>

          {/* Sidebar (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#E3EAE4] p-6 rounded-xs space-y-4 shadow-2xs">
              <div className="w-10 h-10 rounded-xs bg-[#F1F7ED] text-[#2F6F4E] flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-[#0F2F2A]">Merchant Benefits</h3>
              <ul className="space-y-2 text-xs text-[#556961]">
                <li className="flex items-start gap-2">
                  <span className="text-[#2F6F4E] font-bold">✓</span>
                  <span>Instant access to conscious luxury buyers</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2F6F4E] font-bold">✓</span>
                  <span>Nationwide courier pickup at your workshop</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2F6F4E] font-bold">✓</span>
                  <span>Free Facebook page catalog synchronization</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2F6F4E] font-bold">✓</span>
                  <span>Automated double-entry sales & commission ledger</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#0F2F2A] text-white p-6 rounded-xs space-y-3 shadow-md">
              <h4 className="font-bold text-sm">Want to Become a Seller?</h4>
              <p className="text-xs text-white/75 leading-relaxed">
                Join over 40+ certified Bangladeshi ateliers. Start listing your creations in under 5 minutes.
              </p>
              <Link
                href="/register"
                className="inline-flex items-center justify-between w-full px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs rounded-xs transition"
              >
                <span>Register Store</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

import Link from "next/link";
import { Truck, MapPin, ShieldCheck, Clock, CheckCircle2, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Shipping & Delivery Policy | Elyqor Studio Bangladesh",
  description: "Learn about Elyqor's 64-district delivery coverage, shipping rates, transit times, and open-box Cash on Delivery inspection.",
};

export default function ShippingPolicyPage() {
  const lastUpdated = "November 28, 2026";

  const rateZones = [
    { zone: "Dhaka Metro", fee: 60, eta: "24 – 48 Hours", freeOver: 3000, areas: "Gulshan, Banani, Dhanmondi, Uttara, Mirpur, Motijheel, Mohammadpur, Old Dhaka" },
    { zone: "Chittagong Metro", fee: 110, eta: "48 – 72 Hours", freeOver: 3000, areas: "Agrabad, GEC Circle, Nasirabad, Halishahar, Khulshi, Kotwali" },
    { zone: "Sylhet Metro", fee: 110, eta: "48 – 72 Hours", freeOver: 3000, areas: "Zindabazar, Amberkhana, Shahjalal Uposhohor, Shibganj" },
    { zone: "Rajshahi & Khulna", fee: 120, eta: "48 – 72 Hours", freeOver: 3000, areas: "Shaheb Bazar, Motihar, Shibbari, Daulatpur, Sonadanga" },
    { zone: "All Other Districts", fee: 130, eta: "72 – 96 Hours", freeOver: 3000, areas: "All remaining 60 districts and upazilas across Bangladesh" },
  ];

  return (
    <div className="min-h-screen bg-[#FAFCF9] text-[#0F2F2A] flex flex-col font-sans selection:bg-[#2F6F4E] selection:text-white antialiased">
      <Navbar />

      <main className="flex-1 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-10 sm:py-16 space-y-12">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-[#E0E8E1] pb-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2F6F4E]">
            <Truck className="w-4 h-4" />
            <span>Nationwide Logistics Protocol</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F2F2A] uppercase font-serif sm:font-sans">
            Shipping & Delivery Policy
          </h1>
          <p className="text-xs sm:text-sm text-[#556961] leading-relaxed">
            Effective: {lastUpdated} • Certified courier dispatch with doorstep open-box inspection across all 64 districts of Bangladesh.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Body (8 cols) */}
          <div className="lg:col-span-8 space-y-10 text-xs sm:text-sm text-[#556961] leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                1. 64-District Courier Network
              </h2>
              <p>
                Elyqor partners directly with Bangladesh&apos;s leading tech-enabled courier networks — <strong>Steadfast Express Logistics</strong>, <strong>Pathao Courier</strong>, <strong>RedX</strong>, and <strong>Paperfly</strong>. Every parcel is dispatched with an official consignment tracking number, real-time rider assignment, and SMS updates sent to your phone.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                2. Shipping Rates & Delivery Time Matrix
              </h2>
              <div className="overflow-x-auto border border-[#E0E8E1] rounded-xs bg-white shadow-2xs">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#FAFCF9] border-b border-[#E0E8E1] text-[#0F2F2A] uppercase font-bold text-[11px]">
                    <tr>
                      <th className="p-3.5">Delivery Zone</th>
                      <th className="p-3.5">Standard Rate</th>
                      <th className="p-3.5">Transit ETA</th>
                      <th className="p-3.5">Free Delivery Over</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E0E8E1]">
                    {rateZones.map((rz, idx) => (
                      <tr key={idx} className="hover:bg-[#F6FAF7] transition">
                        <td className="p-3.5 font-bold text-[#0F2F2A]">
                          {rz.zone}
                          <span className="block text-[10px] text-[#556961] font-normal">{rz.areas}</span>
                        </td>
                        <td className="p-3.5 font-extrabold text-[#2F6F4E]">৳ {rz.fee}</td>
                        <td className="p-3.5 text-[#556961]">{rz.eta}</td>
                        <td className="p-3.5 text-[#0F2F2A] font-semibold">৳ {rz.freeOver.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-[#556961]">
                * Orders totaling <strong>৳ 3,000 or more</strong> qualify for automatic 100% free delivery anywhere in Bangladesh.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                3. Open-Box Inspection Protocol at Doorstep
              </h2>
              <p>
                To eliminate the traditional anxiety of online shopping in Bangladesh, Elyqor operates an exclusive <strong>Open-Box Inspection</strong> protocol on all Cash on Delivery shipments:
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 p-3.5 bg-white border border-[#E0E8E1] rounded-xs">
                  <span className="w-6 h-6 rounded-xs bg-[#F1F7ED] text-[#2F6F4E] font-bold text-xs flex items-center justify-center shrink-0">1</span>
                  <div>
                    <h4 className="font-bold text-xs text-[#0F2F2A]">Rider Arrival</h4>
                    <p className="text-[11px] text-[#556961]">The rider brings the parcel sealed with an official Elyqor Quality Audit holographic sticker.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3.5 bg-white border border-[#E0E8E1] rounded-xs">
                  <span className="w-6 h-6 rounded-xs bg-[#F1F7ED] text-[#2F6F4E] font-bold text-xs flex items-center justify-center shrink-0">2</span>
                  <div>
                    <h4 className="font-bold text-xs text-[#0F2F2A]">Open & Verify Before Paying</h4>
                    <p className="text-[11px] text-[#556961]">You have the right to open the flyer in the presence of the rider, verify the color, fabric, and accessories, and test electronic devices.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3.5 bg-white border border-[#E0E8E1] rounded-xs">
                  <span className="w-6 h-6 rounded-xs bg-[#F1F7ED] text-[#2F6F4E] font-bold text-xs flex items-center justify-center shrink-0">3</span>
                  <div>
                    <h4 className="font-bold text-xs text-[#0F2F2A]">Pay or Instant Return</h4>
                    <p className="text-[11px] text-[#556961]">If completely satisfied, hand over the exact cash or pay via bKash/Nagad. If there is any defect or mismatch, return it directly to the rider with zero delivery charge.</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F2F2A] uppercase tracking-wide">
                4. Order Dispatch Timeline
              </h2>
              <p>
                Once an order is confirmed, the verified merchant packs the items within <strong>24 hours</strong>. Parcels are inspected by the merchant, handed to the courier hub, and tracking numbers are generated immediately. You can check status anytime on our <Link href="/tracking" className="text-[#2F6F4E] underline font-bold">Live Tracking Radar</Link>.
              </p>
            </section>
          </div>

          {/* Sidebar (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#E3EAE4] p-6 rounded-xs space-y-4 shadow-2xs">
              <div className="w-10 h-10 rounded-xs bg-[#F1F7ED] text-[#2F6F4E] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-[#0F2F2A]">Delivery Assurances</h3>
              <ul className="space-y-2 text-xs text-[#556961]">
                <li className="flex items-start gap-2">
                  <span className="text-[#2F6F4E] font-bold">✓</span>
                  <span>100% Open-Box Doorstep Check</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2F6F4E] font-bold">✓</span>
                  <span>Free Delivery on orders over ৳ 3,000</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2F6F4E] font-bold">✓</span>
                  <span>Official Steadfast / Pathao SMS tracking</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2F6F4E] font-bold">✓</span>
                  <span>7-Day Doorstep Exchange Guarantee</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#0F2F2A] text-white p-6 rounded-xs space-y-3 shadow-md">
              <h4 className="font-bold text-sm">Have a Tracking Code?</h4>
              <p className="text-xs text-white/75 leading-relaxed">
                Enter your consignment code (e.g. ST-BD-89210-DH) to inspect your parcel&apos;s live milestone location.
              </p>
              <Link
                href="/tracking"
                className="inline-flex items-center justify-between w-full px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs rounded-xs transition"
              >
                <span>Open Live Radar</span>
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

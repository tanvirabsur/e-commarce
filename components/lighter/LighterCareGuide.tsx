"use client";

import Link from "next/link";
import { ArrowRight, Droplet, Flame, ShieldCheck, Wrench } from "lucide-react";
import { useLighter } from "./LighterProvider";
import LighterSubHeader from "./LighterSubHeader";
import LighterSubFooter from "./LighterSubFooter";
import { Reveal } from "./LighterMotion";

const CHAPTERS = [
  {
    num: "01",
    id: "refill",
    icon: Droplet,
    title: "Refilling the Oil Core",
    summary: "All brass and vintage kerosene lighters ship dry for safe courier transport.",
    steps: [
      "Pull the inner metal insert smoothly upward out of the brass outer shell.",
      "Turn the insert upside down and lift the felt pad marked 'Lift to Fill'.",
      "Saturate the packed cotton slowly with standard Zippo or Ronsonol lighter fluid — stop before pooling.",
      "Seat the felt pad back flat, slide the insert home, and wipe any surface residue dry before striking.",
    ],
    note: "Never use LPG butane gas, petrol, or cooking oils inside cotton-wick windproof lighters.",
  },
  {
    num: "02",
    id: "flint",
    icon: Flame,
    title: "Replacing the Flint",
    summary: "If the spark wheel turns stiffly or throws weak sparks, a fresh flint restores instant ignition.",
    steps: [
      "Remove the insert and unscrew the small brass spring screw at the base.",
      "Withdraw the coiled spring slowly and tap out the worn sliver of flint.",
      "Drop one fresh universal flint straight into the tube.",
      "Re-insert the spring and turn the brass screw until finger-tight — never over-torque.",
    ],
    note: "Keep a spare flint tucked cleanly beneath the felt pad so you are never caught dry.",
  },
  {
    num: "03",
    id: "wick",
    icon: Wrench,
    title: "Wick Trim & Height",
    summary: "Clean flame geometry comes from keeping the braided cotton wick centered and trimmed.",
    steps: [
      "Pull the blackened wick tip gently upward with tweezers until fresh white fiber appears.",
      "Trim the charred top flush with the upper rim of the perforated windproof chimney.",
      "Tuck the wick slightly upright near the center so airflow lights cleanly on the first roll.",
    ],
    note: "One full wick lasts months of regular daily strikes before needing trimming.",
  },
  {
    num: "04",
    id: "patina",
    icon: ShieldCheck,
    title: "Brass Patina & Open-Box Care",
    summary: "Solid brass, copper, and roasted walnut mature beautifully with pocket carry.",
    steps: [
      "Wipe brushed brass and matte obsidian shells with a dry microfiber cloth after handling.",
      "Allow natural antique patina to deepen over time — or brighten lightly with a non-abrasive brass cloth.",
      "Always inspect hinge tension, engraved edges, and box contents during open-box COD delivery.",
    ],
    note: "Avoid harsh chemical sprays or soaking wood-inlay bodies in water.",
  },
];

export default function LighterCareGuide() {
  const { config } = useLighter();
  const accent = config.accentColor || "#A4004F";

  return (
    <div
      className="min-h-screen bg-[#FAF9F7] text-[#111011]"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <LighterSubHeader />

      {/* Editorial Header */}
      <section className="border-b border-[#E4DDDF] bg-[#FFFFFF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-20 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.32em] font-bold" style={{ color: accent }}>
              Ownership Journal
            </p>
            <h1
              className="text-4xl sm:text-6xl lg:text-[68px] font-bold leading-[0.98] tracking-[-0.035em] text-[#111011]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Built to Refill.
              <br />
              Meant to Keep.
            </h1>
            <p className="text-sm sm:text-base text-[#5B5256] leading-[1.75] max-w-xl">
              Practical bench notes on filling kerosene cores, swapping flints, keeping a crisp
              windproof flame, and letting solid brass age with character.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-2 lg:justify-end">
            {CHAPTERS.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="px-4 py-2 border border-[#DFD7DA] hover:border-[#A4004F] hover:text-[#A4004F] text-[11px] font-bold uppercase tracking-[0.18em] transition"
              >
                {c.num} {c.title.split(" ")[0]}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Chapters */}
      <main className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-20 space-y-16">
        {CHAPTERS.map((ch, idx) => (
          <Reveal key={ch.id} delay={idx * 60}>
            <section
              id={ch.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-[#FFFFFF] border border-[#E4DDDF] p-7 sm:p-12 scroll-mt-24"
            >
              <div className="lg:col-span-4 space-y-4">
                <div className="flex items-center gap-3">
                  <span
                    className="text-4xl font-bold tracking-tighter"
                    style={{ color: accent, fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {ch.num}
                  </span>
                  <ch.icon className="w-5 h-5 text-[#7A7175]" strokeWidth={1.6} />
                </div>
                <h2
                  className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#111011]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {ch.title}
                </h2>
                <p className="text-sm text-[#5B5256] leading-relaxed">{ch.summary}</p>
              </div>

              <div className="lg:col-span-8 space-y-6">
                <ol className="divide-y divide-[#EFE8EB]">
                  {ch.steps.map((step, i) => (
                    <li key={i} className="py-4 flex items-start gap-4 text-sm text-[#2A2527]">
                      <span
                        className="font-mono text-xs font-bold pt-0.5 shrink-0"
                        style={{ color: accent }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
                <div className="p-4 bg-[#FAF6F8] border-l-2 text-xs text-[#4C4447]" style={{ borderColor: accent }}>
                  <strong className="uppercase tracking-[0.14em] mr-2" style={{ color: accent }}>
                    Bench Note:
                  </strong>
                  {ch.note}
                </div>
              </div>
            </section>
          </Reveal>
        ))}

        {/* CTA Banner */}
        <div className="bg-[#111011] text-white p-10 sm:p-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-lg">
            <p className="text-[10px] uppercase tracking-[0.28em] font-bold text-[#FF7AB5]">
              Need Support?
            </p>
            <h3
              className="text-3xl sm:text-4xl font-bold tracking-[-0.03em]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Ready to add a brass piece?
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/lighter"
              className="ember-btn-sheen px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white inline-flex items-center gap-2"
              style={{ backgroundColor: accent }}
            >
              <span>Browse Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/lighter/track"
              className="px-7 py-3.5 border border-white/35 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-white hover:text-[#111011] transition"
            >
              Track Parcel
            </Link>
          </div>
        </div>
      </main>

      <LighterSubFooter />
    </div>
  );
}

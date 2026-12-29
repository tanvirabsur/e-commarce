import type { Metadata } from "next";
import { Suspense } from "react";
import { readLighterDB } from "@/lib/lighter-store";
import { DEFAULT_LIGHTER_DB } from "@/lib/lighter-defaults";
import LighterProvider from "@/components/lighter/LighterProvider";
import "./lighter.css";

export const metadata: Metadata = {
  title: "EMBER by Elyqor | Precision Brass & Refillable Lighters",
  description:
    "Curated refillable windproof oil lighters, ultra-slim brass cores, and velvet collector gift boxes delivered across Bangladesh with open-box Cash on Delivery.",
};

async function ProviderLoader({ children }: { children: React.ReactNode }) {
  const db = await readLighterDB();
  return <LighterProvider initialConfig={db.config}>{children}</LighterProvider>;
}

export default function LighterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#111011] selection:bg-[#A4004F] selection:text-white">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300..700;1,9..40,400&family=Space+Grotesk:wght@500;600;700&display=swap"
        rel="stylesheet"
      />
      <Suspense fallback={<LighterProvider initialConfig={DEFAULT_LIGHTER_DB.config}>{children}</LighterProvider>}>
        <ProviderLoader>{children}</ProviderLoader>
      </Suspense>
    </div>
  );
}

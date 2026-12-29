import { Suspense } from "react";
import { readLighterDB } from "@/lib/lighter-store";
import LighterStorefront from "@/components/lighter/LighterStorefront";

async function LighterStoreLoader() {
  const db = await readLighterDB();
  return (
    <LighterStorefront
      initialData={{
        config: db.config,
        products: db.products.filter((p) => p.isActive),
        reviews: db.reviews.filter((r) => r.isVisible),
      }}
    />
  );
}

export default function LighterPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF9F7] flex items-center justify-center text-[#A4004F] text-xs uppercase tracking-[0.26em] font-semibold">
          Loading Collection…
        </div>
      }
    >
      <LighterStoreLoader />
    </Suspense>
  );
}

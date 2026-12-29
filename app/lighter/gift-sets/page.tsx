import { Suspense } from "react";
import { readLighterDB } from "@/lib/lighter-store";
import LighterGiftSets from "@/components/lighter/LighterGiftSets";

async function GiftSetsLoader() {
  const db = await readLighterDB();
  const active = db.products.filter((p) => p.isActive);
  const giftProducts = active.filter((p) => p.category === "Gift Sets");
  return <LighterGiftSets giftProducts={giftProducts} allProducts={active} />;
}

export default function LighterGiftSetsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF9F7] flex items-center justify-center text-[#A4004F] text-xs uppercase tracking-[0.26em] font-semibold">
          Loading Gift Atelier…
        </div>
      }
    >
      <GiftSetsLoader />
    </Suspense>
  );
}

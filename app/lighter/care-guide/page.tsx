import { Suspense } from "react";
import LighterCareGuide from "@/components/lighter/LighterCareGuide";

export default function LighterCareGuidePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF9F7] flex items-center justify-center text-[#A4004F] text-xs uppercase tracking-[0.26em] font-semibold">
          Loading Care Guide…
        </div>
      }
    >
      <LighterCareGuide />
    </Suspense>
  );
}

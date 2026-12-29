import { Suspense } from "react";
import LighterTrackPage from "@/components/lighter/LighterTrackPage";

export default function LighterTrackRoutePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF9F7] flex items-center justify-center text-[#A4004F] text-xs uppercase tracking-[0.26em] font-semibold">
          Loading Tracker…
        </div>
      }
    >
      <LighterTrackPage />
    </Suspense>
  );
}

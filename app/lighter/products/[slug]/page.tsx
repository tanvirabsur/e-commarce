import { Suspense } from "react";
import { notFound } from "next/navigation";
import { readLighterDB } from "@/lib/lighter-store";
import LighterProductDetail from "@/components/lighter/LighterProductDetail";

async function ProductLoader({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const db = await readLighterDB();
  const active = db.products.filter((p) => p.isActive);
  const product = active.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const related = active.filter((p) => p.id !== product.id).slice(0, 4);
  const reviews = db.reviews.filter((r) => r.isVisible);

  return <LighterProductDetail product={product} related={related} reviews={reviews} />;
}

export default function LighterProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF9F7] flex items-center justify-center text-[#A4004F] text-xs uppercase tracking-[0.26em] font-semibold">
          Loading Piece…
        </div>
      }
    >
      <ProductLoader params={params} />
    </Suspense>
  );
}

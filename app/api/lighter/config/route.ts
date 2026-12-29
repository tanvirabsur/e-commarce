import { NextResponse } from "next/server";
import { getSessionFromRequest } from "@/lib/admin-auth";
import { readLighterDB, writeLighterDB } from "@/lib/lighter-store";
import type { LighterStoreConfig } from "@/lib/lighter-types";

export async function GET() {
  const db = await readLighterDB();
  return NextResponse.json(
    {
      config: db.config,
      products: db.products.filter((p) => p.isActive),
      reviews: db.reviews.filter((r) => r.isVisible),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function PATCH(request: Request) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<LighterStoreConfig>;
    const db = await readLighterDB();

    db.config = {
      ...db.config,
      ...body,
      hero: { ...db.config.hero, ...(body.hero || {}) },
      editorial: { ...db.config.editorial, ...(body.editorial || {}) },
      bundleTiers: { ...db.config.bundleTiers, ...(body.bundleTiers || {}) },
      shipping: { ...db.config.shipping, ...(body.shipping || {}) },
      contact: { ...db.config.contact, ...(body.contact || {}) },
      updatedAt: new Date().toISOString(),
    };

    await writeLighterDB(db);
    return NextResponse.json({ success: true, config: db.config });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Failed to update config" },
      { status: 400 }
    );
  }
}

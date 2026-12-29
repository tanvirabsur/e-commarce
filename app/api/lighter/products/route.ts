import { NextResponse } from "next/server";
import { getSessionFromRequest } from "@/lib/admin-auth";
import { readLighterDB, slugify, writeLighterDB } from "@/lib/lighter-store";
import type { LighterProduct } from "@/lib/lighter-types";

export async function POST(request: Request) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!body?.name || typeof body.price !== "number" || body.price <= 0) {
      return NextResponse.json(
        { success: false, error: "Valid product name and positive price are required." },
        { status: 400 }
      );
    }

    const db = await readLighterDB();
    const now = new Date().toISOString();
    const id = `ltr_${Date.now().toString(36)}`;
    const baseSlug = slugify(body.name) || id;

    const product: LighterProduct = {
      id,
      slug: db.products.some((p) => p.slug === baseSlug) ? `${baseSlug}-${id.slice(-4)}` : baseSlug,
      name: String(body.name).trim(),
      brand: String(body.brand || "ELYQOR ATELIER").trim().toUpperCase(),
      category: body.category || "Brass & Oil",
      finish: String(body.finish || "Brushed Brass").trim(),
      fuelType: String(body.fuelType || "Refillable Oil / Kerosene").trim(),
      dimensions: String(body.dimensions || "57 × 38 × 13 mm").trim(),
      weight: String(body.weight || "68 g").trim(),
      price: Math.round(Number(body.price)),
      compareAtPrice: body.compareAtPrice ? Math.round(Number(body.compareAtPrice)) : undefined,
      stock: Math.max(0, Math.round(Number(body.stock ?? 10))),
      sku: String(body.sku || `EMB-${id.slice(-5).toUpperCase()}`).trim(),
      badge: body.badge ? String(body.badge).trim() : "",
      description: String(body.description || "Refillable windproof pocket lighter crafted for daily carry.").trim(),
      features: Array.isArray(body.features) && body.features.length > 0
        ? body.features.map((f: string) => String(f).trim()).filter(Boolean)
        : ["Refillable windproof core", "Solid metal casing", "Open-box COD checked"],
      imageUrl: String(body.imageUrl || "/lighter/prod-zodiac-brass.jpg").trim(),
      gallery: Array.isArray(body.gallery) && body.gallery.length > 0
        ? body.gallery
        : [String(body.imageUrl || "/lighter/prod-zodiac-brass.jpg").trim()],
      isFeatured: Boolean(body.isFeatured),
      isActive: body.isActive !== false,
      rating: 5.0,
      reviewCount: 0,
      createdAt: now,
      updatedAt: now,
    };

    db.products.unshift(product);
    await writeLighterDB(db);

    return NextResponse.json({ success: true, product }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Failed to create product" },
      { status: 400 }
    );
  }
}

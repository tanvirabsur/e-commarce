import { NextResponse } from "next/server";
import { getSessionFromRequest } from "@/lib/admin-auth";
import { readLighterDB, writeLighterDB } from "@/lib/lighter-store";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await request.json();
    const db = await readLighterDB();
    const index = db.products.findIndex((p) => p.id === id);

    if (index === -1) {
      return NextResponse.json({ success: false, error: "Product not found." }, { status: 404 });
    }

    const existing = db.products[index];
    const imageUrl = body.imageUrl ? String(body.imageUrl).trim() : existing.imageUrl;

    db.products[index] = {
      ...existing,
      ...body,
      id: existing.id,
      price: body.price !== undefined ? Math.round(Number(body.price)) : existing.price,
      compareAtPrice:
        body.compareAtPrice === "" || body.compareAtPrice === null
          ? undefined
          : body.compareAtPrice !== undefined
            ? Math.round(Number(body.compareAtPrice))
            : existing.compareAtPrice,
      stock: body.stock !== undefined ? Math.max(0, Math.round(Number(body.stock))) : existing.stock,
      imageUrl,
      gallery: Array.isArray(body.gallery)
        ? body.gallery
        : imageUrl !== existing.imageUrl
          ? [imageUrl, ...existing.gallery.filter((g) => g !== imageUrl)]
          : existing.gallery,
      updatedAt: new Date().toISOString(),
    };

    await writeLighterDB(db);
    return NextResponse.json({ success: true, product: db.products[index] });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Failed to update product" },
      { status: 400 }
    );
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const db = await readLighterDB();
  const initialLen = db.products.length;
  db.products = db.products.filter((p) => p.id !== id);

  if (db.products.length === initialLen) {
    return NextResponse.json({ success: false, error: "Product not found." }, { status: 404 });
  }

  await writeLighterDB(db);
  return NextResponse.json({ success: true });
}

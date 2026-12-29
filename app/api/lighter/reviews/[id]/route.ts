import { NextResponse } from "next/server";
import { readLighterDB, writeLighterDB } from "@/lib/lighter-store";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await request.json();
  const db = await readLighterDB();
  const review = db.reviews.find((r) => r.id === id);

  if (!review) {
    return NextResponse.json({ success: false, error: "Review not found." }, { status: 404 });
  }

  if (typeof body.isVisible === "boolean") {
    review.isVisible = body.isVisible;
  }

  await writeLighterDB(db);
  return NextResponse.json({ success: true, review });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const db = await readLighterDB();
  db.reviews = db.reviews.filter((r) => r.id !== id);
  await writeLighterDB(db);
  return NextResponse.json({ success: true });
}

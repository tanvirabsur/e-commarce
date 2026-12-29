import { NextResponse } from "next/server";
import { getSessionFromRequest } from "@/lib/admin-auth";
import { readLighterDB, writeLighterDB } from "@/lib/lighter-store";
import type { LighterReview } from "@/lib/lighter-types";

export async function POST(request: Request) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!body?.name || !body?.comment) {
      return NextResponse.json(
        { success: false, error: "Name and review comment are required." },
        { status: 400 }
      );
    }

    const db = await readLighterDB();
    const review: LighterReview = {
      id: `rev_${Date.now().toString(36)}`,
      name: String(body.name).trim(),
      city: String(body.city || "Dhaka").trim(),
      productName: String(body.productName || "Signature Lighter").trim(),
      rating: Math.max(1, Math.min(5, Math.round(Number(body.rating || 5)))),
      comment: String(body.comment).trim(),
      verified: body.verified !== false,
      date: new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" }),
      isVisible: body.isVisible !== false,
    };

    db.reviews.unshift(review);
    await writeLighterDB(db);
    return NextResponse.json({ success: true, review }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Failed to save review" },
      { status: 400 }
    );
  }
}

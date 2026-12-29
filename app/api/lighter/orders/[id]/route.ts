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
    const order = db.orders.find((o) => o.id === id);

    if (!order) {
      return NextResponse.json({ success: false, error: "Order not found." }, { status: 404 });
    }

    if (body.status) order.status = body.status;
    if (body.courierProvider !== undefined) order.courierProvider = String(body.courierProvider).trim();
    if (body.trackingNumber !== undefined) order.trackingNumber = String(body.trackingNumber).trim();
    if (body.adminNote !== undefined) order.adminNote = String(body.adminNote).trim();
    order.updatedAt = new Date().toISOString();

    await writeLighterDB(db);
    return NextResponse.json({ success: true, order });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Failed to update order" },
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
  const prevLen = db.orders.length;
  db.orders = db.orders.filter((o) => o.id !== id);
  if (db.orders.length === prevLen) {
    return NextResponse.json({ success: false, error: "Order not found." }, { status: 404 });
  }
  await writeLighterDB(db);
  return NextResponse.json({ success: true });
}

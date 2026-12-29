import { NextResponse } from "next/server";
import { readLighterDB, writeLighterDB } from "@/lib/lighter-store";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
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

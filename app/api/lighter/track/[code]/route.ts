import { NextResponse } from "next/server";
import { readLighterDB } from "@/lib/lighter-store";

export async function GET(
  _request: Request,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const q = decodeURIComponent(code).trim().toLowerCase();
  const db = await readLighterDB();

  const order = db.orders.find(
    (o) =>
      o.orderNumber.toLowerCase() === q ||
      (o.trackingNumber && o.trackingNumber.toLowerCase() === q) ||
      o.customerPhone.replace(/\D/g, "") === q.replace(/\D/g, "")
  );

  if (!order) {
    return NextResponse.json(
      { success: false, error: "No order found matching that code or phone number." },
      { status: 404 }
    );
  }

  return NextResponse.json(
    {
      success: true,
      order: {
        orderNumber: order.orderNumber,
        status: order.status,
        courierProvider: order.courierProvider || "Pending Assignment",
        trackingNumber: order.trackingNumber || "Generating",
        district: order.district,
        itemCount: order.itemCount,
        total: order.total,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
        items: order.items.map((i) => ({ name: i.name, quantity: i.quantity })),
      },
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

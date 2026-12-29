import { NextResponse } from "next/server";
import { getSessionFromRequest } from "@/lib/admin-auth";
import { readLighterDB } from "@/lib/lighter-store";

export async function GET(request: Request) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const db = await readLighterDB();
  const totalRevenue = db.orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = db.orders.filter((o) => o.status === "pending").length;
  const activeProducts = db.products.filter((p) => p.isActive).length;
  const lowStockCount = db.products.filter((p) => p.isActive && p.stock <= 10).length;

  return NextResponse.json(
    {
      ...db,
      stats: {
        totalRevenue,
        totalOrders: db.orders.length,
        pendingOrders,
        activeProducts,
        totalProducts: db.products.length,
        lowStockCount,
      },
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

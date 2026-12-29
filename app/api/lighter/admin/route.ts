import { NextResponse } from "next/server";
import { readLighterDB } from "@/lib/lighter-store";

export async function GET() {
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

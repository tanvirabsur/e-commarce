import { NextResponse } from "next/server";
import { getSessionFromRequest } from "@/lib/admin-auth";
import { appendOrderToGoogleSheet } from "@/lib/integrations";
import type { LighterOrder } from "@/lib/lighter-types";

export async function POST(request: Request) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const origin = new URL(request.url).origin;
  const now = new Date().toISOString();
  const sampleOrder: LighterOrder = {
    id: "test_sheet",
    orderNumber: "EMB-TEST-0001",
    customerName: "Test Order (Elyqor Admin)",
    customerPhone: "01700-000000",
    district: "Dhaka",
    shippingZone: "inside_dhaka",
    deliveryAddress: "Test row sent from /admin/security",
    paymentMethod: "cod",
    items: [
      {
        productId: "ltr_01",
        slug: "zorro-z3-celestial-compass-engraved-brass",
        productUrl: `${origin}/lighter/products/zorro-z3-celestial-compass-engraved-brass`,
        name: "ZORRO Z3-8005 Celestial Compass Engraved Lighter",
        brand: "ZORRO",
        sku: "EMB-ZR-8005",
        imageUrl: `${origin}/lighter/prod-zodiac-brass.jpg`,
        price: 1690,
        quantity: 1,
      },
    ],
    itemCount: 1,
    subtotal: 1690,
    bundleDiscount: 0,
    bkashDiscount: 0,
    shippingCharge: 60,
    total: 1750,
    status: "pending",
    notes: "Sample test row — safe to delete",
    createdAt: now,
    updatedAt: now,
  };

  const res = await appendOrderToGoogleSheet(sampleOrder, origin);
  if (!res.synced) {
    return NextResponse.json({ success: false, error: res.error }, { status: 400 });
  }
  return NextResponse.json({ success: true, message: "Sample row added to your Google Sheet!" });
}

import { NextResponse } from "next/server";
import { calculateLighterTotals } from "@/lib/lighter-defaults";
import { readLighterDB, writeLighterDB } from "@/lib/lighter-store";
import type { LighterOrder, LighterOrderItem, LighterShippingZone } from "@/lib/lighter-types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      customerName,
      customerPhone,
      district = "Dhaka",
      shippingZone = "inside_dhaka",
      deliveryAddress,
      paymentMethod = "cod",
      bkashTrxId,
      notes,
      items = [],
    } = body;

    if (!customerName || !customerPhone || !deliveryAddress || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { success: false, error: "Name, phone, delivery address, and at least one lighter are required." },
        { status: 400 }
      );
    }

    const db = await readLighterDB();
    const resolvedItems: LighterOrderItem[] = [];

    for (const reqItem of items) {
      const product = db.products.find((p) => p.id === reqItem.productId && p.isActive);
      if (!product) {
        return NextResponse.json(
          { success: false, error: `Selected lighter is unavailable (${reqItem.productId}).` },
          { status: 400 }
        );
      }
      const qty = Math.max(1, Math.min(20, Math.round(Number(reqItem.quantity || 1))));
      if (product.stock < qty) {
        return NextResponse.json(
          { success: false, error: `Only ${product.stock} left in stock for "${product.name}".` },
          { status: 400 }
        );
      }
      resolvedItems.push({
        productId: product.id,
        name: product.name,
        brand: product.brand,
        sku: product.sku,
        imageUrl: product.imageUrl,
        price: product.price,
        quantity: qty,
      });
    }

    const zone: LighterShippingZone =
      shippingZone === "dhaka_sub" || shippingZone === "outside_dhaka" ? shippingZone : "inside_dhaka";
    const payMethod: "cod" | "bkash" = paymentMethod === "bkash" ? "bkash" : "cod";

    const totals = calculateLighterTotals(
      resolvedItems,
      db.config.bundleTiers,
      db.config.shipping,
      zone,
      payMethod
    );

    // Deduct stock atomically
    for (const item of resolvedItems) {
      const target = db.products.find((p) => p.id === item.productId);
      if (target) {
        target.stock = Math.max(0, target.stock - item.quantity);
        target.updatedAt = new Date().toISOString();
      }
    }

    const now = new Date().toISOString();
    const seq = 1001 + db.orders.length;
    const order: LighterOrder = {
      id: `ord_ltr_${Date.now().toString(36)}`,
      orderNumber: `EMB-2026-${seq}`,
      customerName: String(customerName).trim(),
      customerPhone: String(customerPhone).trim(),
      district: String(district).trim(),
      shippingZone: zone,
      deliveryAddress: String(deliveryAddress).trim(),
      paymentMethod: payMethod,
      bkashTrxId: payMethod === "bkash" && bkashTrxId ? String(bkashTrxId).trim() : undefined,
      items: resolvedItems,
      itemCount: totals.itemCount,
      subtotal: totals.subtotal,
      bundleDiscount: totals.bundleDiscount,
      bkashDiscount: totals.bkashDiscount,
      shippingCharge: totals.shippingCharge,
      total: totals.total,
      status: "pending",
      notes: notes ? String(notes).trim() : undefined,
      createdAt: now,
      updatedAt: now,
    };

    db.orders.unshift(order);
    await writeLighterDB(db);

    return NextResponse.json({ success: true, order }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Failed to place order" },
      { status: 400 }
    );
  }
}

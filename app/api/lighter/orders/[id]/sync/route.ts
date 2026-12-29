import { NextResponse } from "next/server";
import { getEffectiveIntegrations, getSessionFromRequest } from "@/lib/admin-auth";
import {
  appendOrderToGoogleSheet,
  formatOrderTelegramMessage,
  resolveSiteOrigin,
  sendTelegramMessage,
} from "@/lib/integrations";
import { readLighterDB, writeLighterDB } from "@/lib/lighter-store";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await request.json().catch(() => ({}));
  const target: "telegram" | "sheets" | "both" =
    body.target === "telegram" || body.target === "sheets" ? body.target : "both";

  const db = await readLighterDB();
  const order = db.orders.find((o) => o.id === id);
  if (!order) {
    return NextResponse.json({ success: false, error: "Order not found." }, { status: 404 });
  }

  const integrations = await getEffectiveIntegrations();
  const origin = resolveSiteOrigin(new URL(request.url).origin, integrations.siteUrl);

  const result: { telegram?: { sent: boolean; error?: string }; sheets?: { synced: boolean; error?: string } } = {};

  if (target === "telegram" || target === "both") {
    const tg = await sendTelegramMessage(formatOrderTelegramMessage(order, origin));
    order.telegramSent = tg.sent;
    order.telegramError = tg.sent ? undefined : tg.error;
    result.telegram = tg;
  }

  if (target === "sheets" || target === "both") {
    const sh = await appendOrderToGoogleSheet(order, origin);
    order.sheetsSynced = sh.synced;
    order.sheetsError = sh.synced ? undefined : sh.error;
    result.sheets = sh;
  }

  order.updatedAt = new Date().toISOString();
  await writeLighterDB(db);

  return NextResponse.json({ success: true, order, result });
}

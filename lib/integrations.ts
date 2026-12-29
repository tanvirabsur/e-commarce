import { getEffectiveIntegrations } from "./admin-auth";
import type { LighterOrder } from "./lighter-types";

export function formatBDDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function escapeHtml(input: string): string {
  return String(input || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function resolveSiteOrigin(requestOrigin?: string, configuredUrl?: string): string {
  const base = (configuredUrl || requestOrigin || "http://localhost:3000").replace(/\/+$/, "");
  return base;
}

export async function sendTelegramMessage(
  htmlText: string,
  options?: { chatId?: string; botToken?: string }
): Promise<{ sent: boolean; error?: string }> {
  const cfg = await getEffectiveIntegrations();
  const token = (options?.botToken || cfg.telegramBotToken || "").trim();
  const chatId = (options?.chatId || cfg.telegramOrderChatId || "").trim();

  if (!token) {
    return { sent: false, error: "TELEGRAM_BOT_TOKEN is not configured yet." };
  }
  if (!chatId) {
    return { sent: false, error: "Telegram Chat ID is not configured yet." };
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: htmlText,
        parse_mode: "HTML",
        disable_web_page_preview: false,
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);

    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; description?: string };
    if (!res.ok || !data.ok) {
      return { sent: false, error: data.description || `Telegram HTTP ${res.status}` };
    }
    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "Failed to reach Telegram API.",
    };
  }
}

export function formatOrderTelegramMessage(order: LighterOrder, origin: string): string {
  const base = resolveSiteOrigin(origin);
  const itemsBlock = order.items
    .map((item, idx) => {
      const productUrl =
        item.productUrl ||
        (item.slug ? `${base}/lighter/products/${item.slug}` : `${base}/lighter`);
      const fullProductUrl = productUrl.startsWith("http") ? productUrl : `${base}${productUrl}`;
      const lineTotal = (item.price * item.quantity).toLocaleString();
      return [
        `${idx + 1}. <b>${escapeHtml(item.name)}</b>`,
        `   Qty: ${item.quantity} × ${item.price.toLocaleString()} Tk = <b>${lineTotal} Tk</b>`,
        `   SKU: <code>${escapeHtml(item.sku)}</code> | <a href="${escapeHtml(fullProductUrl)}">View Product</a>`,
      ].join("\n");
    })
    .join("\n\n");

  const payLine =
    order.paymentMethod === "bkash"
      ? `bKash${order.bkashTrxId ? ` (TrxID: <code>${escapeHtml(order.bkashTrxId)}</code>)` : ""}`
      : "Cash on Delivery (Open-Box)";

  return [
    `<b>🔥 NEW LIGHTER ORDER — ${escapeHtml(order.orderNumber)}</b>`,
    `Date: ${escapeHtml(formatBDDate(order.createdAt))} (BDT)`,
    ``,
    `<b>Customer</b>`,
    `Name: ${escapeHtml(order.customerName)}`,
    `Phone: <code>${escapeHtml(order.customerPhone)}</code>`,
    `District: ${escapeHtml(order.district)} (${escapeHtml(order.shippingZone)})`,
    `Address: ${escapeHtml(order.deliveryAddress)}`,
    `Payment: ${payLine}`,
    order.notes ? `Note: ${escapeHtml(order.notes)}` : "",
    ``,
    `<b>Items (${order.itemCount})</b>`,
    itemsBlock,
    ``,
    `Subtotal: ${order.subtotal.toLocaleString()} Tk`,
    order.bundleDiscount > 0 ? `Bundle Discount: -${order.bundleDiscount.toLocaleString()} Tk` : "",
    order.bkashDiscount > 0 ? `bKash Discount: -${order.bkashDiscount.toLocaleString()} Tk` : "",
    `Shipping: ${order.shippingCharge === 0 ? "FREE" : `${order.shippingCharge} Tk`}`,
    `<b>Total Payable: ${order.total.toLocaleString()} Tk</b>`,
    ``,
    `<a href="${escapeHtml(`${base}/admin/lighter`)}">Open Admin Dashboard →</a>`,
  ]
    .filter((line) => line !== "")
    .join("\n");
}

export async function appendOrderToGoogleSheet(
  order: LighterOrder,
  origin?: string
): Promise<{ synced: boolean; error?: string }> {
  const cfg = await getEffectiveIntegrations();
  const webhookUrl = (cfg.googleSheetsWebhookUrl || "").trim();

  if (!webhookUrl) {
    return { synced: false, error: "GOOGLE_SHEETS_WEBHOOK_URL is not configured yet." };
  }

  const base = resolveSiteOrigin(origin, cfg.siteUrl);

  const productUrls = order.items.map((item) => {
    const raw =
      item.productUrl ||
      (item.slug ? `${base}/lighter/products/${item.slug}` : `${base}/lighter`);
    return raw.startsWith("http") ? raw : `${base}${raw}`;
  });

  const productImages = order.items.map((item) => {
    const img = item.imageUrl || "";
    return img.startsWith("http") ? img : `${base}${img}`;
  });

  const payload = {
    action: "append_order",
    orderNumber: order.orderNumber,
    date: formatBDDate(order.createdAt),
    isoDate: order.createdAt,
    status: order.status,
    customerName: order.customerName,
    customerPhone: order.customerPhone,
    district: order.district,
    shippingZone: order.shippingZone,
    deliveryAddress: order.deliveryAddress,
    paymentMethod: order.paymentMethod.toUpperCase(),
    bkashTrxId: order.bkashTrxId || "",
    itemCount: order.itemCount,
    itemsSummary: order.items.map((i) => `${i.quantity}x ${i.name} (${i.price} Tk)`).join(" | "),
    productNames: order.items.map((i) => i.name).join(" | "),
    productSkus: order.items.map((i) => i.sku).join(" | "),
    productUrls: productUrls.join(" | "),
    productImages: productImages.join(" | "),
    subtotal: order.subtotal,
    bundleDiscount: order.bundleDiscount,
    bkashDiscount: order.bkashDiscount,
    shippingCharge: order.shippingCharge,
    total: order.total,
    notes: order.notes || "",
    adminNote: order.adminNote || "",
    courierProvider: order.courierProvider || "",
    trackingNumber: order.trackingNumber || "",
    adminDashboardUrl: `${base}/admin/lighter`,
  };

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow",
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!res.ok) {
      return { synced: false, error: `Google Sheets Webhook HTTP ${res.status}` };
    }
    return { synced: true };
  } catch (err) {
    return {
      synced: false,
      error: err instanceof Error ? err.message : "Failed to reach Google Sheets Webhook.",
    };
  }
}

export const GOOGLE_APPS_SCRIPT_TEMPLATE = `function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var headers = [
    "Date (BDT)", "Order #", "Status", "Customer Name", "Phone",
    "District", "Shipping Zone", "Address", "Payment", "bKash TrxID",
    "Qty", "Products", "SKUs", "Product URLs", "Product Images",
    "Subtotal", "Bundle Discount", "bKash Discount", "Shipping", "Total (Tk)",
    "Gift/Customer Note", "Courier", "Tracking #", "Admin Note", "Dashboard Link"
  ];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
  }
  var d = JSON.parse(e.postData.contents);
  sheet.appendRow([
    d.date || "", d.orderNumber || "", d.status || "", d.customerName || "", d.customerPhone || "",
    d.district || "", d.shippingZone || "", d.deliveryAddress || "", d.paymentMethod || "", d.bkashTrxId || "",
    d.itemCount || 0, d.itemsSummary || "", d.productSkus || "", d.productUrls || "", d.productImages || "",
    d.subtotal || 0, d.bundleDiscount || 0, d.bkashDiscount || 0, d.shippingCharge || 0, d.total || 0,
    d.notes || "", d.courierProvider || "", d.trackingNumber || "", d.adminNote || "", d.adminDashboardUrl || ""
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}`;

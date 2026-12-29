import { NextResponse } from "next/server";
import {
  getSessionFromRequest,
  maskSecret,
  normalizeEmail,
  normalizePhone,
  readAdminAuthStore,
  writeAdminAuthStore,
  type AdminAllowlistEntry,
} from "@/lib/admin-auth";

export async function GET(request: Request) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const store = await readAdminAuthStore();
  const envBotToken = (process.env.TELEGRAM_BOT_TOKEN || "").trim();
  const envChatId = (process.env.TELEGRAM_ORDER_CHAT_ID || "").trim();
  const envSheets = (process.env.GOOGLE_SHEETS_WEBHOOK_URL || "").trim();

  return NextResponse.json(
    {
      success: true,
      session,
      admins: store.admins,
      integrations: {
        telegramBotTokenConfigured: Boolean(envBotToken || store.integrations.telegramBotToken),
        telegramBotTokenMasked: maskSecret(envBotToken || store.integrations.telegramBotToken),
        telegramOrderChatId: envChatId || store.integrations.telegramOrderChatId,
        googleSheetsWebhookConfigured: Boolean(envSheets || store.integrations.googleSheetsWebhookUrl),
        googleSheetsWebhookMasked: maskSecret(envSheets || store.integrations.googleSheetsWebhookUrl),
        siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "").trim() || store.integrations.siteUrl,
        envOverrides: {
          telegramBotToken: Boolean(envBotToken),
          telegramOrderChatId: Boolean(envChatId),
          googleSheetsWebhookUrl: Boolean(envSheets),
        },
      },
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function PATCH(request: Request) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const store = await readAdminAuthStore();

    if (body.integrations && typeof body.integrations === "object") {
      const incoming = body.integrations;
      if (typeof incoming.telegramBotToken === "string" && incoming.telegramBotToken.trim()) {
        store.integrations.telegramBotToken = incoming.telegramBotToken.trim();
      }
      if (typeof incoming.telegramOrderChatId === "string") {
        store.integrations.telegramOrderChatId = incoming.telegramOrderChatId.trim();
      }
      if (
        typeof incoming.googleSheetsWebhookUrl === "string" &&
        incoming.googleSheetsWebhookUrl.trim()
      ) {
        store.integrations.googleSheetsWebhookUrl = incoming.googleSheetsWebhookUrl.trim();
      }
      if (typeof incoming.siteUrl === "string") {
        store.integrations.siteUrl = incoming.siteUrl.trim().replace(/\/+$/, "");
      }
    }

    if (body.addAdmin && typeof body.addAdmin === "object") {
      const email = normalizeEmail(String(body.addAdmin.email || ""));
      const telegramPhone = normalizePhone(String(body.addAdmin.telegramPhone || ""));
      const name = String(body.addAdmin.name || "Admin").trim();
      const telegramChatId = String(body.addAdmin.telegramChatId || "").trim();
      const role: "owner" | "manager" = body.addAdmin.role === "owner" ? "owner" : "manager";

      if (!email || !telegramPhone) {
        return NextResponse.json(
          { success: false, error: "Valid Gmail and Telegram phone are required." },
          { status: 400 }
        );
      }

      const existing = store.admins.find((a) => normalizeEmail(a.email) === email);
      if (existing) {
        existing.name = name;
        existing.telegramPhone = telegramPhone;
        existing.telegramChatId = telegramChatId;
        existing.role = role;
      } else {
        const entry: AdminAllowlistEntry = {
          id: `adm_${Date.now().toString(36)}`,
          name,
          email,
          telegramPhone,
          telegramChatId,
          role,
          createdAt: new Date().toISOString(),
        };
        store.admins.push(entry);
      }
    }

    if (typeof body.removeAdminId === "string") {
      if (store.admins.length <= 1) {
        return NextResponse.json(
          { success: false, error: "At least one authorized admin must remain." },
          { status: 400 }
        );
      }
      store.admins = store.admins.filter((a) => a.id !== body.removeAdminId);
    }

    if (body.updateAdminChat && typeof body.updateAdminChat === "object") {
      const target = store.admins.find((a) => a.id === body.updateAdminChat.id);
      if (target) {
        target.telegramChatId = String(body.updateAdminChat.telegramChatId || "").trim();
        if (body.updateAdminChat.telegramPhone) {
          target.telegramPhone = normalizePhone(String(body.updateAdminChat.telegramPhone));
        }
      }
    }

    await writeAdminAuthStore(store);
    return NextResponse.json({ success: true, message: "Security & integration settings saved." });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Failed to save settings." },
      { status: 400 }
    );
  }
}

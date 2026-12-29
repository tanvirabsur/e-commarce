import { NextResponse } from "next/server";
import { getEffectiveIntegrations, issueOtpChallenge } from "@/lib/admin-auth";
import { formatBDDate, sendTelegramMessage } from "@/lib/integrations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body?.email || "");
    const telegramPhone = String(body?.telegramPhone || "");

    if (!email.trim() || !telegramPhone.trim()) {
      return NextResponse.json(
        { success: false, error: "Authorized Gmail and Telegram phone number are required." },
        { status: 400 }
      );
    }

    const result = await issueOtpChallenge(email, telegramPhone);
    if (!result.ok) {
      return NextResponse.json({ success: false, error: result.error }, { status: result.status });
    }

    const integrations = await getEffectiveIntegrations();
    const targetChatId =
      (result.admin.telegramChatId || "").trim() || integrations.telegramOrderChatId || "";

    const msg = [
      `<b>🔐 Elyqor Admin Login Code</b>`,
      ``,
      `Your 6-digit verification code is:`,
      `<code>${result.code}</code>`,
      ``,
      `Account: ${result.admin.email}`,
      `Time: ${formatBDDate(new Date().toISOString())} (BDT)`,
      `Expires in: <b>5 minutes</b>`,
      `Session duration after login: <b>3 days (72h)</b>`,
      ``,
      `<i>Do not share this code with anyone.</i>`,
    ].join("\n");

    const tg = await sendTelegramMessage(msg, {
      chatId: targetChatId,
      botToken: integrations.telegramBotToken,
    });

    if (!tg.sent) {
      if (process.env.NODE_ENV !== "production") {
        // Dev-only server terminal log so local setup isn't locked out before adding Telegram bot token
        console.warn(
          `\n[DEV ONLY · Telegram not configured yet] Admin OTP for ${result.admin.email} (${result.admin.telegramPhone}): ${result.code}\nReason: ${tg.error}\n`
        );
        return NextResponse.json({
          success: true,
          challengeId: result.challengeId,
          expiresInSeconds: result.expiresInSeconds,
          deliveryChannel: "dev_console",
          message:
            "Telegram bot is not configured yet — for local dev, your 6-digit OTP was printed in the server terminal. Configure Telegram Bot Token in /admin/security after login.",
        });
      }

      return NextResponse.json(
        {
          success: false,
          error: `Could not deliver OTP via Telegram: ${tg.error}. Configure TELEGRAM_BOT_TOKEN and admin Telegram Chat ID.`,
        },
        { status: 503 }
      );
    }

    return NextResponse.json({
      success: true,
      challengeId: result.challengeId,
      expiresInSeconds: result.expiresInSeconds,
      deliveryChannel: "telegram",
      message: "Verification code sent to your Telegram account.",
    });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Failed to send OTP." },
      { status: 400 }
    );
  }
}

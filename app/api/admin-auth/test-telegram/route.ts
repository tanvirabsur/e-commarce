import { NextResponse } from "next/server";
import { getSessionFromRequest } from "@/lib/admin-auth";
import { formatBDDate, sendTelegramMessage } from "@/lib/integrations";

export async function POST(request: Request) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const res = await sendTelegramMessage(
    [
      `<b>✅ Elyqor Telegram Test Alert</b>`,
      `Triggered by: ${session.email}`,
      `Time: ${formatBDDate(new Date().toISOString())} (BDT)`,
      `Your instant lighter order alerts & OTP logins are working!`,
    ].join("\n")
  );

  if (!res.sent) {
    return NextResponse.json({ success: false, error: res.error }, { status: 400 });
  }
  return NextResponse.json({ success: true, message: "Test message sent to Telegram." });
}

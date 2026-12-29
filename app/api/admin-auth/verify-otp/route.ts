import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  SESSION_MAX_AGE_SECONDS,
  verifyOtpChallenge,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const challengeId = String(body?.challengeId || "");
    const code = String(body?.code || "");

    if (!challengeId || !code) {
      return NextResponse.json(
        { success: false, error: "Verification challenge and 6-digit code are required." },
        { status: 400 }
      );
    }

    const result = await verifyOtpChallenge(challengeId, code);
    if (!result.ok) {
      return NextResponse.json({ success: false, error: result.error }, { status: result.status });
    }

    const response = NextResponse.json({
      success: true,
      session: result.session,
      expiresAt: new Date(result.session.exp * 1000).toISOString(),
    });

    response.cookies.set({
      name: ADMIN_SESSION_COOKIE,
      value: result.token,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: SESSION_MAX_AGE_SECONDS, // Exact 3 days (259200s)
    });

    return response;
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Verification failed." },
      { status: 400 }
    );
  }
}

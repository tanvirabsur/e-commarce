import { NextResponse } from "next/server";
import { getSessionFromRequest } from "@/lib/admin-auth";

export async function GET(request: Request) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json(
      { authenticated: false },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const remainingSeconds = Math.max(0, session.exp - Math.floor(Date.now() / 1000));
  return NextResponse.json(
    {
      authenticated: true,
      session,
      expiresAt: new Date(session.exp * 1000).toISOString(),
      remainingSeconds,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ADMIN_SESSION_COOKIE = "elyqor_admin_session";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow login page freely
  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  // Optimistic cookie presence check for /admin/*
  // Full HMAC-SHA256 + 3-day expiry verification runs inside API routes & AdminLayout
  if (pathname.startsWith("/admin")) {
    const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
    if (!token) {
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};

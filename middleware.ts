import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const SESSION_COOKIE = "admin_session";

function getSecretKey(): Uint8Array {
  const raw = process.env.SESSION_SECRET ?? "dev-only-secret-change-me";
  return new TextEncoder().encode(raw);
}

type SessionPayload = {
  username: string;
  mustChangePwd: boolean;
};

async function readSession(request: NextRequest): Promise<SessionPayload | null> {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) {
    return null;
  }

  try {
    const verified = await jwtVerify(token, getSecretKey());
    const payload = verified.payload as SessionPayload;
    if (!payload.username) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  const session = await readSession(request);
  if (!session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (session.mustChangePwd && pathname !== "/admin/change-password") {
    return NextResponse.redirect(new URL("/admin/change-password", request.url));
  }

  if (!session.mustChangePwd && pathname === "/admin/change-password") {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};

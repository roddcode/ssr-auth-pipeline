import { decrypt } from "@/core/auth/session";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default async function proxy(request: NextRequest) {
  const accessToken = request.cookies.get("access_token")?.value;
  const refreshToken = request.cookies.get("refresh_token")?.value;

  if (accessToken) {
    const payload = await decrypt(accessToken);
    if (payload) return NextResponse.next();
  }

  // Fallback: If access_token is missing/invalid but refresh_token exists,
  // we let the request through to allow the client-side fetcher to hit a 401
  // and trigger the mutex-locked rotation flow.
  if (refreshToken) {
    return NextResponse.next();
  }

  return NextResponse.redirect(new URL("/login", request.url));
}

export const config = {
  matcher: ["/dashboard/:path*"],
};

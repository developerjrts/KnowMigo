import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const session_code = request.cookies.get("session_code")?.value;
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/dashboard") && !session_code) {
    return NextResponse.redirect(new URL("/auth/sign-in", request.url));
  }

  if (pathname === "/" && session_code) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/dashboard/:path*", "/auth/sign-in", "/auth/sign-up"],
};

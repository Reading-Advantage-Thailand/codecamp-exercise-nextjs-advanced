import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  console.log(
    `[${new Date().toISOString()}] ${request.method} ${request.nextUrl.pathname}`,
  );

  const response = NextResponse.next();
  response.headers.set("X-Request-Id", crypto.randomUUID());

  return response;
}

export const config = {
  matcher: ["/api/:path*", "/dashboard/:path*"],
};

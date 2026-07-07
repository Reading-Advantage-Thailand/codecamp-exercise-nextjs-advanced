import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const timestamp = new Date().toISOString();
  const method = request.method;
  const pathname = request.nextUrl.pathname;

  // Log the request — method, pathname, timestamp
  console.log(`[${timestamp}] ${method} ${pathname}`);

  // Check for Authorization header on /api/ routes
  if (pathname.startsWith("/api")) {
    const authHeader = request.headers.get("Authorization");
    if (!authHeader) {
      return NextResponse.json(
        { error: "Unauthorized" }, 
        { status: 401 }
      );
    }
  }

  // Create a response and add a custom X-Request-Id header
  const response = NextResponse.next();
  const requestId = crypto.randomUUID();
  response.headers.set("X-Request-Id", requestId);

  return response;
}

export const config = {
  matcher: ["/api/:path*", "/dashboard/:path*"],
};

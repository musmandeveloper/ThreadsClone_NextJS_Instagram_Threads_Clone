// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken } from "@/lib/login"; // ✅ Your reusable JWT utility


// Routes that require authentication
const protectedRoutes = ["/dashboard", "/api/secure"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // ✅ Check if the route is protected
  const isProtected = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (!isProtected) {
    return NextResponse.next(); // Allow public routes
  }

  // ✅ Get token from cookies
  const token = req.cookies.get("access_token")?.value;

  if (!token) {
    // No token → Redirect to login
    const loginUrl = new URL("/login", req.url);
    return NextResponse.redirect(loginUrl);
  }

  // ✅ Verify JWT token
  const decoded = verifyToken<{ id: string }>(token);

  if (!decoded) {
    // Invalid/expired token → Redirect to login
    const loginUrl = new URL("/login", req.url);
    return NextResponse.redirect(loginUrl);
  }

  // ✅ Token valid → Proceed to requested page
  return NextResponse.next();
}

// ✅ Define which routes this middleware should apply to
export const config = {
  matcher: ["/dashboard/:path*", "/api/secure/:path*"],
};



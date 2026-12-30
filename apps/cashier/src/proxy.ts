/**
 * proxy.ts - runs before every request (Next.js 16 name for middleware.ts).
 * 1) Public pages (login) pass through.  2) No cookie -> /login.
 * 3) Verify the JWT (jose).  4) Role must be "cashier" for this app, else /forbidden.
 * 5) Suspended subscription -> /suspended.  6) Pass the tenant to pages via a REQUEST header.
 *
 * This is only the FIRST wall. The backend must check permissions on every API call too.
 * Keep it light: no database calls here.
 */
import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";

const SECRET = new TextEncoder().encode(process.env.JWT_SECRET);
const APP_ROLE = "cashier";
const PUBLIC_PATHS = ["/login", "/login/home-preview", "/forbidden", "/suspended"];
const LOCAL_UI_ROUTES = new Set([
  "/",
  "/home",
  "/menu",
  "/tables",
  "/orders",
  "/reservations",
  "/schedule",
  "/billing",
  "/pos",
  "/qr-alerts",
]);

// Limit the demo entry point to allowed routes on a local development host.
function isLocalFrontendDemo(req: NextRequest) {
  const { hostname, pathname } = req.nextUrl;
  return (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_CASHIER_FRONTEND_ONLY === "true" &&
    (hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]") &&
    (LOCAL_UI_ROUTES.has(pathname) || /^\/billing\/[^/]+$/.test(pathname))
  );
}

// Validate the existing Cashier session and route users by role and subscription status.
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (PUBLIC_PATHS.includes(pathname)) return NextResponse.next();

  const token = req.cookies.get("ff_session")?.value;
  if (!token) {
    // Only bypass the missing-cookie check for local, explicitly enabled UI demos.
    if (isLocalFrontendDemo(req)) {
      const headers = new Headers(req.headers);
      headers.delete("x-tenant");
      return NextResponse.next({ request: { headers } });
    }
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    const { payload } = await jwtVerify(token, SECRET);
    if (payload.role !== APP_ROLE) return NextResponse.redirect(new URL("/forbidden", req.url));
    if (payload.planStatus === "suspended")
      return NextResponse.redirect(new URL("/suspended", req.url));

    // Set the header on the REQUEST so server components can read it with headers().
    const requestHeaders = new Headers(req.headers);
    requestHeaders.set("x-tenant", String(payload.tenant));
    return NextResponse.next({ request: { headers: requestHeaders } });
  } catch {
    return NextResponse.redirect(new URL("/login", req.url)); // invalid / expired token
  }
}

// Skip static files, images, icons, manifest and the service worker.
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icons|sounds|manifest.webmanifest|sw.js).*)",
  ],
};

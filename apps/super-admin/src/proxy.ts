/**
 * proxy.ts - runs before every request (Next.js 16 name for middleware.ts).
 * 1) Public pages (login) pass through.  2) No cookie -> /login.
 * 3) Verify the JWT (jose).  4) Role must be "super_admin" for this app, else /forbidden.
 * 5) Suspended subscription -> /suspended.  6) Pass the tenant to pages via a REQUEST header.
 *
 * This is only the FIRST wall. The backend must check permissions on every API call too.
 * Keep it light: no database calls here.
 */
import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";

const SECRET = new TextEncoder().encode(process.env.JWT_SECRET);
const APP_ROLE = "super_admin";
const PUBLIC_PATHS = ["/login", "/forbidden", "/suspended"];

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (PUBLIC_PATHS.some((p) => pathname.startsWith(p))) return NextResponse.next();

  const token = req.cookies.get("ff_session")?.value;
  if (!token) return NextResponse.redirect(new URL("/login", req.url));

  try {
    const { payload } = await jwtVerify(token, SECRET);
    if (payload.role !== APP_ROLE) return NextResponse.redirect(new URL("/forbidden", req.url));
    if (payload.planStatus === "suspended") return NextResponse.redirect(new URL("/suspended", req.url));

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
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icons|sounds|manifest.webmanifest|sw.js).*)"],
};

/**
 * proxy.ts - Customer QR app (Next.js 16 name for middleware.ts).
 * Customers do NOT log in. This proxy only works out the TENANT (restaurant) from the hostname:
 *   spicegarden.foodfusion.in  ->  tenant "spicegarden"
 * and passes it to server components in the `x-tenant` REQUEST header.
 * On localhost there is no subdomain, so DEV_TENANT is used.
 * The table session token comes from the QR URL (/t/<token>) and is validated by the backend.
 */
import { NextResponse, type NextRequest } from "next/server";

const ROOT_DOMAIN = process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? "foodfusion.in";

export function proxy(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").split(":")[0] ?? "";
  const isRoot = host === ROOT_DOMAIN || host === `www.${ROOT_DOMAIN}`;
  const sub = host.endsWith(`.${ROOT_DOMAIN}`) ? host.slice(0, -(ROOT_DOMAIN.length + 1)) : null;
  const tenant = sub && !isRoot ? sub : process.env.DEV_TENANT ?? null;

  if (!tenant) return NextResponse.redirect(new URL("/invalid-session", req.url));

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-tenant", tenant);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icons|sounds|manifest.webmanifest|sw.js|invalid-session).*)"],
};

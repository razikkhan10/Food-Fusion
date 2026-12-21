/**
 * Root layout - Kitchen (KDS) app.
 * proxy.ts verified the session and put the tenant in the `x-tenant` request header.
 * We load that tenant's branding once on the server and expose it as CSS variables.
 */
import type { CSSProperties, ReactNode } from "react";
import { headers } from "next/headers";
import { getTenantBranding } from "@ff/api-client";
import { Providers } from "./providers";
import "./globals.css";

export const metadata = { title: "Food Fusion - Kitchen (KDS)" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const tenant = (await headers()).get("x-tenant");
  // Login page has no tenant yet -> Food Fusion default branding.
  const brand = tenant ? await getTenantBranding(tenant) : null;
  const style = brand
    ? ({
        "--brand-primary": brand.primaryColor,
        "--brand-accent": brand.accentColor,
        "--brand-background": brand.backgroundColor,
      } as CSSProperties)
    : undefined;

  return (
    <html lang="en" style={style} suppressHydrationWarning>
      <body className="bg-brand-bg text-gray-900">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

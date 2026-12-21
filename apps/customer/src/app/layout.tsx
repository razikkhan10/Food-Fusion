/**
 * Root layout - Customer QR app.
 * Tenant (restaurant) is resolved in src/proxy.ts from the hostname and passed in the
 * `x-tenant` REQUEST header. Here we load its branding and expose it as CSS variables
 * so every restaurant sees its own colours with the same code.
 */
import type { CSSProperties, ReactNode } from "react";
import { headers } from "next/headers";
import { getTenantBranding } from "@ff/api-client";
import { Providers } from "./providers";
import "./globals.css";

export default async function RootLayout({ children }: { children: ReactNode }) {
  const tenant = (await headers()).get("x-tenant") ?? "demo";
  const brand = await getTenantBranding(tenant);
  const style = {
    "--brand-primary": brand.primaryColor,
    "--brand-accent": brand.accentColor,
    "--brand-background": brand.backgroundColor,
  } as CSSProperties;

  return (
    <html lang="en" style={style} suppressHydrationWarning>
      <body className="bg-brand-bg text-gray-900">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

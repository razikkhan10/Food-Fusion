/**
 * Root layout - Cashier app.
 * proxy.ts verified the session and put the tenant in the `x-tenant` request header.
 * We load that tenant's branding once on the server and expose it as CSS variables.
 */
import type { CSSProperties, ReactNode } from "react";
import { headers } from "next/headers";
import { getTenantBranding } from "@ff/api-client";
import { Providers } from "@/components/layout/AppProviders";
import "@/app/globals.css";

export const metadata = { title: "Food Fusion - Cashier" };

// Load global styles and wrap the root route in the shared Cashier providers.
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

  const configuredTheme = process.env.CASHIER_THEME;
  const theme =
    configuredTheme === "dark" || configuredTheme === "sage" ? configuredTheme : "light";

  return (
    <html
      lang="en"
      style={style}
      data-cashier-theme={theme}
      data-cashier-font={process.env.CASHIER_FONT || "poppins"}
      suppressHydrationWarning
    >
      <body className="bg-brand-bg text-cashier-text">
        <Providers defaultTheme={theme}>{children}</Providers>
      </body>
    </html>
  );
}

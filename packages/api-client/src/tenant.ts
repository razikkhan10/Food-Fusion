/**
 * tenant.ts - fetch a restaurant's branding (logo + colours) on the server.
 * Falls back to Food Fusion defaults so the app still renders if the call fails.
 */
import type { TenantBranding } from "@ff/types";

export const DEFAULT_BRANDING: TenantBranding = {
  primaryColor: "#0f6b66",
  accentColor: "#e8a317",
  backgroundColor: "#f4faf9",
};

export async function getTenantBranding(tenant: string): Promise<TenantBranding> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tenants/${tenant}/branding`, {
      next: { revalidate: 300 }, // cache 5 min on the server
    } as RequestInit);
    if (!res.ok) return DEFAULT_BRANDING;
    return (await res.json()) as TenantBranding;
  } catch {
    return DEFAULT_BRANDING;
  }
}

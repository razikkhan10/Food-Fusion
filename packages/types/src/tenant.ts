/** tenant.ts - a Tenant is one restaurant (white-label customer of the SaaS). */
export interface Tenant {
  id: string;
  slug: string; // used in subdomain: spicegarden.foodfusion.in
  name: string;
  planStatus: "active" | "grace" | "suspended";
}

/** Colours + logo chosen by the restaurant (applied as CSS variables). */
export interface TenantBranding {
  logoUrl?: string;
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
}

export interface Branch {
  id: string;
  tenantId: string;
  name: string;
  city?: string;
}

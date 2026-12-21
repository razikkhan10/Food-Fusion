/**
 * (app)/layout.tsx - layout for everything AFTER login: sidebar + topbar (+ mobile tab bar).
 * The (app) folder is a route group: it does not appear in the URL.
 */
import type { ReactNode } from "react";
import { AppShell, type NavItem } from "@ff/ui";

const NAV: NavItem[] = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/materials", label: "Materials" },
  { href: "/recipes", label: "Recipes" },
  { href: "/suppliers", label: "Suppliers" },
  { href: "/purchase-orders", label: "Purchase Orders" },
  { href: "/stock-in", label: "Stock In" },
  { href: "/wastage", label: "Wastage" },
  { href: "/audit", label: "Audit" },
];

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell appName="Inventory" nav={NAV}>
      {children}
    </AppShell>
  );
}

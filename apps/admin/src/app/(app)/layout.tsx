/**
 * (app)/layout.tsx - layout for everything AFTER login: sidebar + topbar (+ mobile tab bar).
 * The (app) folder is a route group: it does not appear in the URL.
 */
import type { ReactNode } from "react";
import { AppShell, type NavItem } from "@ff/ui";

const NAV: NavItem[] = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/profit-loss", label: "Profit Loss" },
  { href: "/reports", label: "Reports" },
  { href: "/branches", label: "Branches" },
  { href: "/managers", label: "Managers" },
  { href: "/menu", label: "Menu" },
  { href: "/expenses", label: "Expenses" },
  { href: "/branding", label: "Branding" },
  { href: "/subscription", label: "Subscription" },
];

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell appName="Admin" nav={NAV}>
      {children}
    </AppShell>
  );
}

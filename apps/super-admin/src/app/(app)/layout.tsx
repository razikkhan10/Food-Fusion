/**
 * (app)/layout.tsx - layout for everything AFTER login: sidebar + topbar (+ mobile tab bar).
 * The (app) folder is a route group: it does not appear in the URL.
 */
import type { ReactNode } from "react";
import { AppShell, type NavItem } from "@ff/ui";

const NAV: NavItem[] = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/restaurants", label: "Restaurants" },
  { href: "/onboarding", label: "Onboarding" },
  { href: "/subscriptions", label: "Subscriptions" },
  { href: "/branch-requests", label: "Branch Requests" },
  { href: "/modules", label: "Modules" },
  { href: "/payments", label: "Payments" },
  { href: "/audit-logs", label: "Audit Logs" },
];

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell appName="Super Admin" nav={NAV}>
      {children}
    </AppShell>
  );
}

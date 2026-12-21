/**
 * (app)/layout.tsx - layout for everything AFTER login: sidebar + topbar (+ mobile tab bar).
 * The (app) folder is a route group: it does not appear in the URL.
 */
import type { ReactNode } from "react";
import { AppShell, type NavItem } from "@ff/ui";

const NAV: NavItem[] = [
  { href: "/tables", label: "Tables" },
  { href: "/ready-orders", label: "Ready Orders" },
  { href: "/service-requests", label: "Service Requests" },
  { href: "/take-order", label: "Take Order" },
];

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell appName="Waiter" nav={NAV}>
      {children}
    </AppShell>
  );
}

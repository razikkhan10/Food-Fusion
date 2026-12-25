/**
 * (app)/layout.tsx - layout for everything AFTER login: sidebar + topbar (+ mobile tab bar).
 * The (app) folder is a route group: it does not appear in the URL.
 */
import type { ReactNode } from "react";
import { AppShell, type NavItem } from "@ff/ui";

const NAV: NavItem[] = [
  { href: "/pos", label: "Pos" },
  { href: "/tables", label: "Tables" },
  { href: "/menu", label: "Menu" },
  { href: "/orders", label: "Orders" },
  { href: "/reservations", label: "Reservations" },
  { href: "/qr-alerts", label: "Qr Alerts" },
];

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell appName="Cashier" nav={NAV}>
      {children}
    </AppShell>
  );
}

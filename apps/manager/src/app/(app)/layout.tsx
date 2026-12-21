/**
 * (app)/layout.tsx - layout for everything AFTER login: sidebar + topbar (+ mobile tab bar).
 * The (app) folder is a route group: it does not appear in the URL.
 */
import type { ReactNode } from "react";
import { AppShell, type NavItem } from "@ff/ui";

const NAV: NavItem[] = [
  { href: "/staff", label: "Staff" },
  { href: "/attendance", label: "Attendance" },
  { href: "/shifts", label: "Shifts" },
  { href: "/floors", label: "Floors" },
  { href: "/reservations", label: "Reservations" },
  { href: "/menu-stock", label: "Menu Stock" },
  { href: "/order-void", label: "Order Void" },
];

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell appName="Manager" nav={NAV}>
      {children}
    </AppShell>
  );
}

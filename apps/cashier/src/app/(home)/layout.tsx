/**
 * (home)/layout.tsx - layout for everything AFTER login: sidebar + topbar (+ mobile tab bar).
 * The (home) folder is a route group: it does not appear in the URL.
 */
import type { ReactNode } from "react";
import { AppShell, type NavItem } from "@ff/ui";

const NAV: NavItem[] = [
  { href: "/home", label: "Home" },
  { href: "/tables", label: "Tables" },
  { href: "/menu", label: "Menu" },
  { href: "/orders", label: "Orders" },
  { href: "/reservations", label: "Reservations" },
  { href: "/schedule", label: "Schedule" },
  { href: "/qr-alerts", label: "Qr Alerts" },
];

// Apply the shared workspace layout to routes in the Cashier home group.
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div data-cashier-shell className="contents">
      <AppShell appName="Cashier" nav={NAV}>
        {children}
      </AppShell>
    </div>
  );
}

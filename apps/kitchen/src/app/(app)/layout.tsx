/**
 * (app)/layout.tsx - layout for everything AFTER login: sidebar + topbar (+ mobile tab bar).
 * The (app) folder is a route group: it does not appear in the URL.
 */
import type { ReactNode } from "react";
import { AppShell, type NavItem } from "@ff/ui";

const NAV: NavItem[] = [
  { href: "/board", label: "Board" },
  { href: "/stations", label: "Stations" },
  { href: "/history", label: "History" },
];

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell appName="Kitchen (KDS)" nav={NAV}>
      {children}
    </AppShell>
  );
}

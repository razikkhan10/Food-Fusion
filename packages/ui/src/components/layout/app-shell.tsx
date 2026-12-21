/**
 * app-shell.tsx - standard page frame: Sidebar (desktop) + Topbar + content + MobileNav (phone).
 * Every role app uses this so layouts stay consistent.
 */
import type { ReactNode } from "react";
import { Sidebar, type NavItem } from "./sidebar";
import { Topbar } from "./topbar";
import { MobileNav } from "./mobile-nav";

export function AppShell({ appName, nav, children }: { appName: string; nav: NavItem[]; children: ReactNode }) {
  return (
    <div className="flex min-h-dvh bg-brand-bg">
      <Sidebar appName={appName} nav={nav} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar appName={appName} />
        <main className="flex-1 p-4 pb-20 md:pb-4">{children}</main>
      </div>
      <MobileNav nav={nav} />
    </div>
  );
}

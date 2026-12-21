/** mobile-nav.tsx - bottom tab bar shown only on phones (waiter / customer / admin on phone). */
import Link from "next/link";
import type { NavItem } from "./sidebar";

export function MobileNav({ nav }: { nav: NavItem[] }) {
  return (
    <nav aria-label="Mobile" className="fixed inset-x-0 bottom-0 flex justify-around border-t bg-white py-2 md:hidden">
      {nav.slice(0, 5).map((n) => (
        <Link key={n.href} href={n.href} className="px-2 text-xs">
          {n.label}
        </Link>
      ))}
    </nav>
  );
}

/** sidebar.tsx - desktop/tablet navigation. Hidden on phones (MobileNav is used there). */
import Link from "next/link";

export interface NavItem {
  href: string;
  label: string;
}

export function Sidebar({ appName, nav }: { appName: string; nav: NavItem[] }) {
  return (
    <aside className="hidden w-56 shrink-0 border-r bg-white md:block">
      <div className="p-4 text-lg font-semibold text-brand">{appName}</div>
      <nav aria-label="Main" className="flex flex-col gap-1 px-2">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="rounded-md px-3 py-2 text-sm hover:bg-gray-100">
            {n.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

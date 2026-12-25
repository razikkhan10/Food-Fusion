// Groups home table cards by capacity or availability filters.
import type { ReactNode } from "react";
type Props = { title: string; capacity?: number; children: ReactNode };
export function TableSection({ title, capacity, children }: Props) {
  return (
    <section className="border-cashier-border border-b py-[1.25em]">
      <div className="mb-[.85em] flex items-center justify-between gap-3">
        <h2 className="text-[1.42857em] font-medium">{title}</h2>
        {capacity !== undefined && (
          <small className="text-cashier-muted mr-[7em] max-md:mr-0">
            Max Capacity {capacity} members
          </small>
        )}
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,var(--cashier-home-tile)),var(--cashier-home-tile)))] gap-[1.14em] pl-0 min-[87.5rem]:gap-[1.714286em]">
        {children}
      </div>
    </section>
  );
}

import type { ReactNode } from "react";
type Props = { title: string; capacity?: number; children: ReactNode };
export function TableSection({ title, capacity, children }: Props) {
  return (
    <section className="border-b border-stone-200 py-[1.65em]">
      <div className="mb-[1.14em] flex items-center justify-between gap-3">
        <h2 className="text-[1.42857em] font-medium">{title}</h2>
        {capacity !== undefined && (
          <small className="mr-[7em] text-stone-500 max-md:mr-0">
            Max Capacity {capacity} members
          </small>
        )}
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,10em),10em))] gap-[1.14em] pl-0 min-[87.5rem]:gap-[1.714286em]">
        {children}
      </div>
    </section>
  );
}

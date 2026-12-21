/** TableCard.tsx - one table tile on the floor map (label, seats, status). data-testid is used by E2E tests. */
import type { Table } from "@ff/types";
import { TableStatusBadge } from "./TableStatusBadge";

export function TableCard({ table, onSelect }: { table: Table; onSelect?: (t: Table) => void }) {
  return (
    <button
      type="button"
      data-testid={`table-${table.label}`}
      data-status={table.status}
      onClick={() => onSelect?.(table)}
      className="flex min-h-24 flex-col items-start gap-2 rounded-lg border bg-white p-3 text-left"
    >
      <span className="text-lg font-semibold">Table {table.label}</span>
      <span className="text-xs text-gray-500">{table.seats} seats</span>
      <TableStatusBadge status={table.status} />
    </button>
  );
}

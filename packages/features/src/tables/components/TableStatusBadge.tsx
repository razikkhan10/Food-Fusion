/**
 * TableStatusBadge.tsx - coloured badge for the 8 table statuses (cva = typed variants).
 * Labels come from @ff/config so cashier, waiter and manager always agree.
 */
import { cva } from "class-variance-authority";
import { TABLE_STATUS_META } from "@ff/config";
import type { TableStatus } from "@ff/types";

const badge = cva("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium", {
  variants: {
    status: {
      available: "bg-white text-gray-700 border",
      reserved: "bg-blue-100 text-blue-800",
      seated: "bg-orange-100 text-orange-800",
      order_placed: "bg-yellow-100 text-yellow-800",
      cooking: "bg-purple-100 text-purple-800",
      ready: "bg-green-100 text-green-800",
      payment_pending: "bg-red-100 text-red-800",
      inactive: "bg-gray-200 text-gray-600",
    },
  },
});

export function TableStatusBadge({ status, label }: { status: TableStatus; label?: string }) {
  return (
    <span className={badge({ status })} data-status={status}>
      {label ?? TABLE_STATUS_META[status].label}
    </span>
  );
}

/**
 * table-status.ts - the 8 table statuses with label + colour token.
 * Single source for table maps, badges and legends in cashier, waiter and manager apps.
 */
import type { TableStatus } from "@ff/types";

export const TABLE_STATUS_META: Record<TableStatus, { label: string; color: string }> = {
  available: { label: "Available", color: "white" },
  reserved: { label: "Reserved", color: "blue" },
  seated: { label: "Seated", color: "orange" },
  order_placed: { label: "Order Placed", color: "yellow" },
  cooking: { label: "Cooking", color: "purple" },
  ready: { label: "Ready", color: "green" },
  payment_pending: { label: "Payment Pending", color: "red" },
  inactive: { label: "Inactive", color: "gray" },
};

export const TABLE_STATUSES = Object.keys(TABLE_STATUS_META) as TableStatus[];

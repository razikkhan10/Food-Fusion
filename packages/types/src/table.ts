/** table.ts - restaurant table types. The 8 statuses map to the 8 table colours. */
export type TableStatus =
  | "available"
  | "reserved"
  | "seated"
  | "order_placed"
  | "cooking"
  | "ready"
  | "payment_pending"
  | "inactive";

export interface Table {
  id: string;
  branchId: string;
  floorId: string;
  label: string; // "05"
  seats: number;
  status: TableStatus;
}

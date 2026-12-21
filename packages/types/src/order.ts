/** order.ts - order related types. Money is ALWAYS integer paise (Rs 250 = 25000). */
export type OrderType = "dine_in" | "takeaway" | "delivery" | "counter";

export type OrderStatus =
  | "new"
  | "accepted"
  | "preparing"
  | "ready"
  | "served"
  | "billed"
  | "paid"
  | "cancelled"
  | "void";

export interface OrderItem {
  dishId: string;
  name: string;
  unitPricePaise: number;
  qty: number;
  size?: "half" | "full" | "regular" | "large";
  notes?: string; // e.g. "Less spicy"
}

export interface Order {
  id: string;
  branchId: string;
  tableId?: string;
  orderType: OrderType;
  status: OrderStatus;
  items: OrderItem[];
  createdAt: string; // ISO
}

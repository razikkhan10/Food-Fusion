/** order-type-chip.tsx - small label for Dine-in / Takeaway / Delivery / Counter. */
import type { OrderType } from "@ff/types";

const LABEL: Record<OrderType, string> = { dine_in: "Dine-in", takeaway: "Takeaway", delivery: "Delivery", counter: "Counter" };

export function OrderTypeChip({ type }: { type: OrderType }) {
  return <span className="rounded bg-gray-100 px-2 py-0.5 text-xs font-medium">{LABEL[type]}</span>;
}

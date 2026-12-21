/**
 * low-stock.ts - stock level logic for raw materials.
 * ok: above reorder level | low: at/below reorder level | out: zero or less.
 * Quantities share one unit per material (kg, litre, piece).
 */
export type StockLevel = "ok" | "low" | "out";

export function stockLevel(current: number, reorderLevel: number): StockLevel {
  if (current <= 0) return "out";
  if (current <= reorderLevel) return "low";
  return "ok";
}

export const isLowStock = (current: number, reorderLevel: number): boolean => stockLevel(current, reorderLevel) !== "ok";

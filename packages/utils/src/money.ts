/**
 * money.ts - money helpers. RULE: store/calculate in integer PAISE (Rs 250 = 25000).
 * Floats cause rounding errors; only convert to rupees for display.
 */

/** 25000 -> "₹250.00" (Indian formatting). */
export const formatINR = (paise: number): string =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(paise / 100);

/** 250 (rupees, e.g. typed by a user) -> 25000 paise. Rounds to avoid 19.99*100 float errors. */
export const rupeesToPaise = (rupees: number): number => Math.round(rupees * 100);

/** 25000 -> 250. Display/export only. */
export const paiseToRupees = (paise: number): number => paise / 100;

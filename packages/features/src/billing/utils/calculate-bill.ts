/**
 * calculate-bill.ts - THE bill calculation. Highest-priority code to test (money!).
 *
 * All values are integer PAISE. Order of calculation:
 *   subtotal -> discount -> taxable -> service charge -> GST (CGST + SGST) -> round to nearest rupee.
 *
 * Business assumption (confirm with the accountant): GST is charged on (taxable + service charge).
 */
export interface BillLine {
  unitPricePaise: number;
  qty: number;
}

export interface BillOptions {
  /** Percent discount, e.g. 10 for 10%. Ignored if discountFlatPaise is given. */
  discountPercent?: number;
  discountFlatPaise?: number;
  /** Total GST percent (split equally into CGST + SGST). Default 5 (restaurant GST). */
  gstPercent?: number;
  serviceChargePercent?: number;
}

export interface BillResult {
  subtotalPaise: number;
  discountPaise: number;
  taxablePaise: number;
  serviceChargePaise: number;
  cgstPaise: number;
  sgstPaise: number;
  gstPaise: number;
  /** Added/subtracted so the final total is a whole rupee. */
  roundOffPaise: number;
  totalPaise: number;
}

const assertPaise = (n: number, label: string) => {
  if (!Number.isInteger(n) || n < 0) throw new Error(`${label} must be a non-negative integer (paise)`);
};

export function calculateBill(lines: BillLine[], options: BillOptions = {}): BillResult {
  const { discountPercent = 0, discountFlatPaise, gstPercent = 5, serviceChargePercent = 0 } = options;

  let subtotalPaise = 0;
  for (const l of lines) {
    assertPaise(l.unitPricePaise, "unitPricePaise");
    assertPaise(l.qty, "qty");
    subtotalPaise += l.unitPricePaise * l.qty;
  }

  const rawDiscount = discountFlatPaise ?? Math.round((subtotalPaise * discountPercent) / 100);
  assertPaise(rawDiscount, "discount");
  const discountPaise = Math.min(rawDiscount, subtotalPaise); // never discount below zero

  const taxablePaise = subtotalPaise - discountPaise;
  const serviceChargePaise = Math.round((taxablePaise * serviceChargePercent) / 100);
  const gstPaise = Math.round(((taxablePaise + serviceChargePaise) * gstPercent) / 100);
  const cgstPaise = Math.floor(gstPaise / 2);
  const sgstPaise = gstPaise - cgstPaise; // odd paisa goes to SGST so cgst + sgst === gst

  const beforeRound = taxablePaise + serviceChargePaise + gstPaise;
  const totalPaise = Math.round(beforeRound / 100) * 100;

  return {
    subtotalPaise,
    discountPaise,
    taxablePaise,
    serviceChargePaise,
    cgstPaise,
    sgstPaise,
    gstPaise,
    roundOffPaise: totalPaise - beforeRound,
    totalPaise,
  };
}

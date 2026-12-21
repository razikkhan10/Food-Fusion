import { describe, it, expect } from "vitest";
import { calculateBill } from "./calculate-bill";

describe("calculateBill", () => {
  it("adds 5% GST on subtotal", () => {
    const r = calculateBill([{ unitPricePaise: 25000, qty: 2 }]);
    expect(r.subtotalPaise).toBe(50000);
    expect(r.gstPaise).toBe(2500);
    expect(r.totalPaise).toBe(52500);
  });

  it("applies percent discount before GST", () => {
    const r = calculateBill([{ unitPricePaise: 25000, qty: 2 }], { discountPercent: 10 });
    expect(r.discountPaise).toBe(5000);
    expect(r.gstPaise).toBe(2250);
    // 45000 + 2250 = 47250 paise (Rs 472.50) -> rounds up to the next whole rupee
    expect(r.totalPaise).toBe(47300);
    expect(r.roundOffPaise).toBe(50);
  });

  it("flat discount cannot exceed subtotal", () => {
    const r = calculateBill([{ unitPricePaise: 10000, qty: 1 }], { discountFlatPaise: 99999 });
    expect(r.taxablePaise).toBe(0);
    expect(r.totalPaise).toBe(0);
  });

  it("adds service charge and charges GST on it", () => {
    const r = calculateBill([{ unitPricePaise: 25000, qty: 2 }], { discountPercent: 10, serviceChargePercent: 10 });
    expect(r.serviceChargePaise).toBe(4500);
    expect(r.gstPaise).toBe(2475);
    expect(r.totalPaise).toBe(52000);
    expect(r.roundOffPaise).toBe(25);
  });

  it("CGST + SGST always equals GST (odd paisa)", () => {
    const r = calculateBill([{ unitPricePaise: 25000, qty: 2 }], { discountPercent: 10, serviceChargePercent: 10 });
    expect(r.cgstPaise + r.sgstPaise).toBe(r.gstPaise);
  });

  it("rounds the total to a whole rupee", () => {
    const r = calculateBill([{ unitPricePaise: 19900, qty: 1 }]);
    expect(r.totalPaise).toBe(20900);
    expect(r.roundOffPaise).toBe(5);
  });

  it("rejects floats (money must be integer paise)", () => {
    expect(() => calculateBill([{ unitPricePaise: 199.5, qty: 1 }])).toThrow();
  });
});

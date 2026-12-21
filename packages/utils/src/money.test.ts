import { describe, it, expect } from "vitest";
import { formatINR, rupeesToPaise, paiseToRupees } from "./money";

describe("money", () => {
  it("formats paise as INR", () => {
    expect(formatINR(25000)).toContain("250.00");
  });
  it("converts rupees to paise without float error", () => {
    expect(rupeesToPaise(19.99)).toBe(1999);
  });
  it("converts paise to rupees", () => {
    expect(paiseToRupees(25000)).toBe(250);
  });
});

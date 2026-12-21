import { describe, it, expect } from "vitest";
import { isLowStock, stockLevel } from "./low-stock";

describe("stockLevel", () => {
  it("ok above reorder level", () => expect(stockLevel(10, 5)).toBe("ok"));
  it("low at reorder level", () => expect(stockLevel(5, 5)).toBe("low"));
  it("out at zero", () => expect(stockLevel(0, 5)).toBe("out"));
  it("isLowStock true for out", () => expect(isLowStock(0, 5)).toBe(true));
});

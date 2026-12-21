import { describe, it, expect } from "vitest";
import { profitLossSchema } from "./profit-loss.schema";

describe("profitLossSchema", () => {
  it("accepts a valid object", () => {
    expect(profitLossSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(profitLossSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

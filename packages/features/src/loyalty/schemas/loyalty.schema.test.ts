import { describe, it, expect } from "vitest";
import { loyaltySchema } from "./loyalty.schema";

describe("loyaltySchema", () => {
  it("accepts a valid object", () => {
    expect(loyaltySchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(loyaltySchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

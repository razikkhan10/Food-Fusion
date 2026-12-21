import { describe, it, expect } from "vitest";
import { billingSchema } from "./billing.schema";

describe("billingSchema", () => {
  it("accepts a valid object", () => {
    expect(billingSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(billingSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

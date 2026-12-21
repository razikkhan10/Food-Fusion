import { describe, it, expect } from "vitest";
import { purchaseOrdersSchema } from "./purchase-orders.schema";

describe("purchaseOrdersSchema", () => {
  it("accepts a valid object", () => {
    expect(purchaseOrdersSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(purchaseOrdersSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

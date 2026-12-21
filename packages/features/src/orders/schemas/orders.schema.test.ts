import { describe, it, expect } from "vitest";
import { ordersSchema } from "./orders.schema";

describe("ordersSchema", () => {
  it("accepts a valid object", () => {
    expect(ordersSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(ordersSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

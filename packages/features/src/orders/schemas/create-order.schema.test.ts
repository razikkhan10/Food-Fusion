import { describe, it, expect } from "vitest";
import { createOrderSchema } from "./create-order.schema";

describe("createOrderSchema", () => {
  it("accepts a valid order", () => {
    const r = createOrderSchema.safeParse({ tableId: "05", orderType: "dine_in", items: [{ dishId: "d1", qty: 2, notes: "Less Spicy" }] });
    expect(r.success).toBe(true);
  });
  it("rejects an empty cart", () => {
    expect(createOrderSchema.safeParse({ tableId: "05", orderType: "dine_in", items: [] }).success).toBe(false);
  });
  it("rejects qty 0", () => {
    expect(createOrderSchema.safeParse({ tableId: "05", orderType: "dine_in", items: [{ dishId: "d1", qty: 0 }] }).success).toBe(false);
  });
});

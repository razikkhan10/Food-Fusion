import { describe, it, expect } from "vitest";
import { stockInSchema } from "./stock-in.schema";

describe("stockInSchema", () => {
  it("accepts a valid object", () => {
    expect(stockInSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(stockInSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

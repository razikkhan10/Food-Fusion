import { describe, it, expect } from "vitest";
import { suppliersSchema } from "./suppliers.schema";

describe("suppliersSchema", () => {
  it("accepts a valid object", () => {
    expect(suppliersSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(suppliersSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

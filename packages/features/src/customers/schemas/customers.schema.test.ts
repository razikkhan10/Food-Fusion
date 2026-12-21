import { describe, it, expect } from "vitest";
import { customersSchema } from "./customers.schema";

describe("customersSchema", () => {
  it("accepts a valid object", () => {
    expect(customersSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(customersSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

import { describe, it, expect } from "vitest";
import { branchesSchema } from "./branches.schema";

describe("branchesSchema", () => {
  it("accepts a valid object", () => {
    expect(branchesSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(branchesSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

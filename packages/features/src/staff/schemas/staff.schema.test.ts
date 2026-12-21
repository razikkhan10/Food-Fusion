import { describe, it, expect } from "vitest";
import { staffSchema } from "./staff.schema";

describe("staffSchema", () => {
  it("accepts a valid object", () => {
    expect(staffSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(staffSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

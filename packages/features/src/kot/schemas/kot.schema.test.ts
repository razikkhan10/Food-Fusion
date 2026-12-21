import { describe, it, expect } from "vitest";
import { kotSchema } from "./kot.schema";

describe("kotSchema", () => {
  it("accepts a valid object", () => {
    expect(kotSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(kotSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

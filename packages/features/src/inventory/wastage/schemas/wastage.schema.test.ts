import { describe, it, expect } from "vitest";
import { wastageSchema } from "./wastage.schema";

describe("wastageSchema", () => {
  it("accepts a valid object", () => {
    expect(wastageSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(wastageSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

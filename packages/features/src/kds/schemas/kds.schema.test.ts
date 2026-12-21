import { describe, it, expect } from "vitest";
import { kdsSchema } from "./kds.schema";

describe("kdsSchema", () => {
  it("accepts a valid object", () => {
    expect(kdsSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(kdsSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

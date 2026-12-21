import { describe, it, expect } from "vitest";
import { brandingSchema } from "./branding.schema";

describe("brandingSchema", () => {
  it("accepts a valid object", () => {
    expect(brandingSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(brandingSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

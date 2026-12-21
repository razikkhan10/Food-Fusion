import { describe, it, expect } from "vitest";
import { reportsSchema } from "./reports.schema";

describe("reportsSchema", () => {
  it("accepts a valid object", () => {
    expect(reportsSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(reportsSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

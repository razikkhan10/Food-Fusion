import { describe, it, expect } from "vitest";
import { auditSchema } from "./audit.schema";

describe("auditSchema", () => {
  it("accepts a valid object", () => {
    expect(auditSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(auditSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

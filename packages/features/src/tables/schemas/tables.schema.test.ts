import { describe, it, expect } from "vitest";
import { tablesSchema } from "./tables.schema";

describe("tablesSchema", () => {
  it("accepts a valid object", () => {
    expect(tablesSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(tablesSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

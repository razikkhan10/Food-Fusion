import { describe, it, expect } from "vitest";
import { materialsSchema } from "./materials.schema";

describe("materialsSchema", () => {
  it("accepts a valid object", () => {
    expect(materialsSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(materialsSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

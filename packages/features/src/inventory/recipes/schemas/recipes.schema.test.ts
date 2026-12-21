import { describe, it, expect } from "vitest";
import { recipesSchema } from "./recipes.schema";

describe("recipesSchema", () => {
  it("accepts a valid object", () => {
    expect(recipesSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(recipesSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

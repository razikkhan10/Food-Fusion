import { describe, it, expect } from "vitest";
import { menuSchema } from "./menu.schema";

describe("menuSchema", () => {
  it("accepts a valid object", () => {
    expect(menuSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(menuSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

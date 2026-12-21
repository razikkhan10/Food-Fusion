import { describe, it, expect } from "vitest";
import { reservationsSchema } from "./reservations.schema";

describe("reservationsSchema", () => {
  it("accepts a valid object", () => {
    expect(reservationsSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(reservationsSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

import { describe, it, expect } from "vitest";
import { tableQrSchema } from "./table-qr.schema";

describe("tableQrSchema", () => {
  it("accepts a valid object", () => {
    expect(tableQrSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(tableQrSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

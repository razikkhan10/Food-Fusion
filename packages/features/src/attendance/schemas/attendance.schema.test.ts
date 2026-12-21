import { describe, it, expect } from "vitest";
import { attendanceSchema } from "./attendance.schema";

describe("attendanceSchema", () => {
  it("accepts a valid object", () => {
    expect(attendanceSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(attendanceSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

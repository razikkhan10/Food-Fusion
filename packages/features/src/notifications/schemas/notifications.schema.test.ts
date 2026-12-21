import { describe, it, expect } from "vitest";
import { notificationsSchema } from "./notifications.schema";

describe("notificationsSchema", () => {
  it("accepts a valid object", () => {
    expect(notificationsSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(notificationsSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

import { describe, it, expect } from "vitest";
import { subscriptionsSchema } from "./subscriptions.schema";

describe("subscriptionsSchema", () => {
  it("accepts a valid object", () => {
    expect(subscriptionsSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(subscriptionsSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

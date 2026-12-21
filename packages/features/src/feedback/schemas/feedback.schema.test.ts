import { describe, it, expect } from "vitest";
import { feedbackSchema } from "./feedback.schema";

describe("feedbackSchema", () => {
  it("accepts a valid object", () => {
    expect(feedbackSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(feedbackSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

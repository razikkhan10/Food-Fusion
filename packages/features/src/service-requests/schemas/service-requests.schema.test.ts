import { describe, it, expect } from "vitest";
import { serviceRequestsSchema } from "./service-requests.schema";

describe("serviceRequestsSchema", () => {
  it("accepts a valid object", () => {
    expect(serviceRequestsSchema.safeParse({ id: "1", branchId: "b1" }).success).toBe(true);
  });
  it("rejects a missing branchId", () => {
    expect(serviceRequestsSchema.safeParse({ id: "1" }).success).toBe(false);
  });
});

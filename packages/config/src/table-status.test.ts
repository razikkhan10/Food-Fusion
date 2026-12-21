import { describe, it, expect } from "vitest";
import { TABLE_STATUS_META, TABLE_STATUSES } from "./table-status";

describe("table status config", () => {
  it("has exactly 8 statuses", () => {
    expect(TABLE_STATUSES).toHaveLength(8);
  });
  it("payment_pending is red", () => {
    expect(TABLE_STATUS_META.payment_pending.color).toBe("red");
  });
});

import "fake-indexeddb/auto";
import { describe, it, expect, beforeEach } from "vitest";
import { db } from "./db";
import { queueOrder } from "./queue-order";

describe("queueOrder", () => {
  beforeEach(async () => {
    await db.pendingOrders.clear();
  });
  it("stores the order as un-synced with an idempotency key", async () => {
    await queueOrder({ tableId: "05" });
    const rows = await db.pendingOrders.toArray();
    expect(rows).toHaveLength(1);
    expect(rows[0]?.synced).toBe(0);
    expect(rows[0]?.idempotencyKey).toBeTruthy();
  });
});

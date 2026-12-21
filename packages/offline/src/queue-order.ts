/** queue-order.ts - save an order locally when offline. It is sent later by syncPendingOrders(). */
import { generateIdempotencyKey } from "@ff/utils";
import { db } from "./db";

export async function queueOrder(payload: unknown): Promise<void> {
  await db.pendingOrders.add({
    idempotencyKey: generateIdempotencyKey(),
    payload,
    createdAt: Date.now(),
    synced: 0,
  });
}

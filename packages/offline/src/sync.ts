/**
 * sync.ts - push queued orders to the backend when internet returns.
 * Backend MUST honour the Idempotency-Key header. Offline bills are "provisional": final GST
 * total is confirmed by the backend.
 */
import { db } from "./db";

export async function syncPendingOrders(): Promise<number> {
  const rows = await db.pendingOrders.where("synced").equals(0).toArray();
  let sent = 0;
  for (const row of rows) {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json", "Idempotency-Key": row.idempotencyKey },
        body: JSON.stringify(row.payload),
      });
      if (res.ok && row.id !== undefined) {
        await db.pendingOrders.update(row.id, { synced: 1 });
        sent++;
      }
    } catch {
      break; // still offline - stop, try again on the next "online" event
    }
  }
  return sent;
}

// Auto-sync as soon as the browser reports it is online again.
if (typeof window !== "undefined") window.addEventListener("online", () => void syncPendingOrders());

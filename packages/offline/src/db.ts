/**
 * db.ts - IndexedDB schema (via Dexie). Holds orders created while offline.
 * IndexedDB cannot index booleans, so `synced` is 0 | 1.
 */
import Dexie, { type Table } from "dexie";

export interface PendingOrder {
  id?: number;
  idempotencyKey: string; // stops duplicate orders if a retry happens
  payload: unknown;
  createdAt: number;
  synced: 0 | 1;
}

class FoodFusionDB extends Dexie {
  pendingOrders!: Table<PendingOrder, number>;

  constructor() {
    super("food-fusion");
    this.version(1).stores({
      pendingOrders: "++id, idempotencyKey, synced, createdAt",
    });
  }
}

export const db = new FoodFusionDB();

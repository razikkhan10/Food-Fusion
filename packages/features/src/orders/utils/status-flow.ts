/** status-flow.ts - order status state machine helpers (rules live in @ff/config ORDER_STATUS_FLOW). */
import { ORDER_STATUS_FLOW } from "@ff/config";
import type { OrderStatus } from "@ff/types";

export const canTransition = (from: OrderStatus, to: OrderStatus): boolean => ORDER_STATUS_FLOW[from].includes(to);

/** Statuses that are final - no more actions possible. */
export const isFinalStatus = (s: OrderStatus): boolean => ORDER_STATUS_FLOW[s].length === 0;

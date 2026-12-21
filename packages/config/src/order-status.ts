/**
 * order-status.ts - allowed order status flow (state machine).
 * Each key lists the statuses it may move to. Used by features/orders canTransition().
 */
import type { OrderStatus } from "@ff/types";

export const ORDER_STATUS_FLOW: Record<OrderStatus, readonly OrderStatus[]> = {
  new: ["accepted", "cancelled"],
  accepted: ["preparing", "cancelled"],
  preparing: ["ready", "cancelled"],
  ready: ["served"],
  served: ["billed"],
  billed: ["paid", "void"],
  paid: [],
  cancelled: [],
  void: [],
};

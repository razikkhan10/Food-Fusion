/**
 * permissions.ts - role -> permission matrix (UI level).
 * "*" means everything. The BACKEND must enforce the same rules; this only hides/blocks UI.
 */
import type { Role } from "@ff/types";

export type Permission = string; // "domain.action" e.g. "order.create"

export const PERMISSIONS: Record<Role, readonly Permission[]> = {
  super_admin: ["*"],
  admin: ["*"],
  cashier: ["order.create", "bill.create", "payment.collect", "discount.limited"],
  waiter: ["order.create", "service.complete", "bill.request"],
  chef: ["kot.accept", "kot.ready"],
  manager: ["staff.create", "order.void.approve", "menu.stock.toggle", "table.manage"],
  inventory: ["stock.in", "stock.issue", "wastage.create", "po.create"],
  delivery: ["delivery.update"],
  receptionist: ["reservation.manage", "table.seat"],
};

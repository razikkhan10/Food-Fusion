/**
 * roles.ts - human readable role labels + the role that is allowed into each app.
 * The Role type itself lives in @ff/types (bottom layer).
 */
import type { Role } from "@ff/types";
import type { AppName } from "./apps";

export { ROLES, type Role } from "@ff/types";

export const ROLE_LABELS: Record<Role, string> = {
  super_admin: "Super Admin",
  admin: "Admin / Owner",
  manager: "Manager",
  cashier: "Cashier",
  chef: "Chef (Kitchen)",
  waiter: "Waiter",
  inventory: "Inventory Manager",
  delivery: "Delivery",
  receptionist: "Receptionist",
};

/** Which role may open which app. proxy.ts reads this. Customer app has no role (QR session). */
export const APP_ROLE: Record<Exclude<AppName, "customer">, Role> = {
  "super-admin": "super_admin",
  admin: "admin",
  manager: "manager",
  cashier: "cashier",
  kitchen: "chef",
  waiter: "waiter",
  inventory: "inventory",
};

/** 3-letter codes used inside the auto-generated Role ID, e.g. FF-RYL-CSH01 -> CSH = cashier. */
export const ROLE_ID_CODES: Partial<Record<Role, string>> = {
  manager: "MGR",
  cashier: "CSH",
  chef: "CHF",
  waiter: "WTR",
  inventory: "INV",
  delivery: "DLV",
  receptionist: "RCP",
};

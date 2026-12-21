/**
 * roles.ts - the list of roles in Food Fusion. One source of truth for the whole repo.
 * Customers have no login (QR session token), so they are not a Role.
 */
export const ROLES = [
  "super_admin",
  "admin",
  "manager",
  "cashier",
  "chef",
  "waiter",
  "inventory",
  "delivery",
  "receptionist",
] as const;

export type Role = (typeof ROLES)[number];

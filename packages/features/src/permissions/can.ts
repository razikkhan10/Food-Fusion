/**
 * can.ts - UI-level permission check. "*" = all permissions.
 * Remember: this only hides/blocks UI. The backend MUST enforce the same rule.
 */
import { PERMISSIONS, type Permission } from "@ff/config";
import type { Role } from "@ff/types";

export const can = (role: Role, permission: Permission): boolean => {
  const list = PERMISSIONS[role] ?? [];
  return list.includes("*") || list.includes(permission);
};

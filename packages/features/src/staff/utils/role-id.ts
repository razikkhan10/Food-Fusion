/**
 * role-id.ts - validate the auto-generated staff Role ID, e.g. FF-RYL-CSH01
 * FF = Food Fusion, RYL = restaurant code, CSH = role code, 01 = running number.
 * The BACKEND generates it; the frontend only validates / displays it (login form, staff list).
 */
import { ROLE_ID_CODES } from "@ff/config";
import type { Role } from "@ff/types";

const ROLE_ID_REGEX = /^FF-([A-Z0-9]{3})-([A-Z]{3})(\d{2,})$/;

export const isValidRoleId = (id: string): boolean => ROLE_ID_REGEX.test(id);

/** Returns the role a Role ID belongs to, or null if the format/code is unknown. */
export function roleFromRoleId(id: string): Role | null {
  const m = ROLE_ID_REGEX.exec(id);
  if (!m) return null;
  const entry = Object.entries(ROLE_ID_CODES).find(([, code]) => code === m[2]);
  return (entry?.[0] as Role | undefined) ?? null;
}

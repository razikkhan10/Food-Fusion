/** Can.tsx - <Can role={role} permission="bill.create">...</Can> renders children only if allowed. */
import type { ReactNode } from "react";
import type { Permission } from "@ff/config";
import type { Role } from "@ff/types";
import { can } from "./can";

export function Can({ role, permission, children, fallback = null }: { role: Role; permission: Permission; children: ReactNode; fallback?: ReactNode }) {
  return <>{can(role, permission) ? children : fallback}</>;
}

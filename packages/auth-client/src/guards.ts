/** guards.ts - small role guard used by client components (backend still enforces for real). */
import type { Role } from "@ff/types";
import type { Session } from "./session";

export function hasRole(session: Pick<Session, "role"> | null | undefined, allowed: Role | Role[]): boolean {
  if (!session) return false;
  return (Array.isArray(allowed) ? allowed : [allowed]).includes(session.role);
}

/** Throws if the role is not allowed - use in server actions / loaders. */
export function requireRole(session: Pick<Session, "role"> | null | undefined, allowed: Role | Role[]): void {
  if (!hasRole(session, allowed)) throw new Error("FORBIDDEN");
}

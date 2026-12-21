/**
 * session.ts - ask the backend "who am I?" and log out.
 * The browser sends the httpOnly cookie automatically; we never touch the token.
 */
import { api, apiSend } from "@ff/api-client";
import type { Role } from "@ff/types";

export interface Session {
  userId: string;
  role: Role;
  tenant: string;
  branchId?: string;
  planStatus: "active" | "grace" | "suspended";
}

export const getSession = () => api<Session>("/auth/me");
export const logout = () => apiSend<void>("/auth/logout", "POST");

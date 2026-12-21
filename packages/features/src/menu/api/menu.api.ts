/** menu.api.ts - typed endpoints for the menu domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { MenuRecord } from "../types";

export const menuApi = {
  list: (branchId: string) => api<MenuRecord[]>(`/branches/${branchId}/menu`),
  get: (id: string) => api<MenuRecord>(`/menu/${id}`),
};

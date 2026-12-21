/** tables.api.ts - typed endpoints for the tables domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { TablesRecord } from "../types";

export const tablesApi = {
  list: (branchId: string) => api<TablesRecord[]>(`/branches/${branchId}/tables`),
  get: (id: string) => api<TablesRecord>(`/tables/${id}`),
};

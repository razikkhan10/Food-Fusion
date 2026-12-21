/** wastage.api.ts - typed endpoints for the wastage domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { WastageRecord } from "../types";

export const wastageApi = {
  list: (branchId: string) => api<WastageRecord[]>(`/branches/${branchId}/wastage`),
  get: (id: string) => api<WastageRecord>(`/wastage/${id}`),
};

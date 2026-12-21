/** kot.api.ts - typed endpoints for the kot domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { KotRecord } from "../types";

export const kotApi = {
  list: (branchId: string) => api<KotRecord[]>(`/branches/${branchId}/kot`),
  get: (id: string) => api<KotRecord>(`/kot/${id}`),
};

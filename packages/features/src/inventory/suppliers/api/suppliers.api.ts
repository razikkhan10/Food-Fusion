/** suppliers.api.ts - typed endpoints for the suppliers domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { SuppliersRecord } from "../types";

export const suppliersApi = {
  list: (branchId: string) => api<SuppliersRecord[]>(`/branches/${branchId}/suppliers`),
  get: (id: string) => api<SuppliersRecord>(`/suppliers/${id}`),
};

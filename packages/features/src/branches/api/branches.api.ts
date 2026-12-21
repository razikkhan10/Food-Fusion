/** branches.api.ts - typed endpoints for the branches domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { BranchesRecord } from "../types";

export const branchesApi = {
  list: (branchId: string) => api<BranchesRecord[]>(`/branches/${branchId}/branches`),
  get: (id: string) => api<BranchesRecord>(`/branches/${id}`),
};

/** staff.api.ts - typed endpoints for the staff domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { StaffRecord } from "../types";

export const staffApi = {
  list: (branchId: string) => api<StaffRecord[]>(`/branches/${branchId}/staff`),
  get: (id: string) => api<StaffRecord>(`/staff/${id}`),
};

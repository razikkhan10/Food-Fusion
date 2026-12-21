/** reports.api.ts - typed endpoints for the reports domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { ReportsRecord } from "../types";

export const reportsApi = {
  list: (branchId: string) => api<ReportsRecord[]>(`/branches/${branchId}/reports`),
  get: (id: string) => api<ReportsRecord>(`/reports/${id}`),
};

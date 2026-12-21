/** profit-loss.api.ts - typed endpoints for the profit-loss domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { ProfitLossRecord } from "../types";

export const profitLossApi = {
  list: (branchId: string) => api<ProfitLossRecord[]>(`/branches/${branchId}/profit-loss`),
  get: (id: string) => api<ProfitLossRecord>(`/profit-loss/${id}`),
};

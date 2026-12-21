/** stock-in.api.ts - typed endpoints for the stock-in domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { StockInRecord } from "../types";

export const stockInApi = {
  list: (branchId: string) => api<StockInRecord[]>(`/branches/${branchId}/stock-in`),
  get: (id: string) => api<StockInRecord>(`/stock-in/${id}`),
};

/** loyalty.api.ts - typed endpoints for the loyalty domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { LoyaltyRecord } from "../types";

export const loyaltyApi = {
  list: (branchId: string) => api<LoyaltyRecord[]>(`/branches/${branchId}/loyalty`),
  get: (id: string) => api<LoyaltyRecord>(`/loyalty/${id}`),
};

/** billing.api.ts - typed endpoints for the billing domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { BillingRecord } from "../types";

export const billingApi = {
  list: (branchId: string) => api<BillingRecord[]>(`/branches/${branchId}/billing`),
  get: (id: string) => api<BillingRecord>(`/billing/${id}`),
};

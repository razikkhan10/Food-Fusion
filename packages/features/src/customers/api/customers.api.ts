/** customers.api.ts - typed endpoints for the customers domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { CustomersRecord } from "../types";

export const customersApi = {
  list: (branchId: string) => api<CustomersRecord[]>(`/branches/${branchId}/customers`),
  get: (id: string) => api<CustomersRecord>(`/customers/${id}`),
};

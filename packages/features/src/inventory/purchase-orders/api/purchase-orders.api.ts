/** purchase-orders.api.ts - typed endpoints for the purchase-orders domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { PurchaseOrdersRecord } from "../types";

export const purchaseOrdersApi = {
  list: (branchId: string) => api<PurchaseOrdersRecord[]>(`/branches/${branchId}/purchase-orders`),
  get: (id: string) => api<PurchaseOrdersRecord>(`/purchase-orders/${id}`),
};

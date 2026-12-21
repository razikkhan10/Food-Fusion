/** orders.api.ts - typed endpoints for the orders domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { OrdersRecord } from "../types";

export const ordersApi = {
  list: (branchId: string) => api<OrdersRecord[]>(`/branches/${branchId}/orders`),
  get: (id: string) => api<OrdersRecord>(`/orders/${id}`),
};

/** subscriptions.api.ts - typed endpoints for the subscriptions domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { SubscriptionsRecord } from "../types";

export const subscriptionsApi = {
  list: (branchId: string) => api<SubscriptionsRecord[]>(`/branches/${branchId}/subscriptions`),
  get: (id: string) => api<SubscriptionsRecord>(`/subscriptions/${id}`),
};

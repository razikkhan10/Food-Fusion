/** kds.api.ts - typed endpoints for the kds domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { KdsRecord } from "../types";

export const kdsApi = {
  list: (branchId: string) => api<KdsRecord[]>(`/branches/${branchId}/kds`),
  get: (id: string) => api<KdsRecord>(`/kds/${id}`),
};

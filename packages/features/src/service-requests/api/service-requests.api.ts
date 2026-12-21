/** service-requests.api.ts - typed endpoints for the service-requests domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { ServiceRequestsRecord } from "../types";

export const serviceRequestsApi = {
  list: (branchId: string) => api<ServiceRequestsRecord[]>(`/branches/${branchId}/service-requests`),
  get: (id: string) => api<ServiceRequestsRecord>(`/service-requests/${id}`),
};

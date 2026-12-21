/** branding.api.ts - typed endpoints for the branding domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { BrandingRecord } from "../types";

export const brandingApi = {
  list: (branchId: string) => api<BrandingRecord[]>(`/branches/${branchId}/branding`),
  get: (id: string) => api<BrandingRecord>(`/branding/${id}`),
};

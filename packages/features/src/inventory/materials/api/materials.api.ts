/** materials.api.ts - typed endpoints for the materials domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { MaterialsRecord } from "../types";

export const materialsApi = {
  list: (branchId: string) => api<MaterialsRecord[]>(`/branches/${branchId}/materials`),
  get: (id: string) => api<MaterialsRecord>(`/materials/${id}`),
};

/** audit.api.ts - typed endpoints for the audit domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { AuditRecord } from "../types";

export const auditApi = {
  list: (branchId: string) => api<AuditRecord[]>(`/branches/${branchId}/audit`),
  get: (id: string) => api<AuditRecord>(`/audit/${id}`),
};

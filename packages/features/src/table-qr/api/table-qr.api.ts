/** table-qr.api.ts - typed endpoints for the table-qr domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { TableQrRecord } from "../types";

export const tableQrApi = {
  list: (branchId: string) => api<TableQrRecord[]>(`/branches/${branchId}/table-qr`),
  get: (id: string) => api<TableQrRecord>(`/table-qr/${id}`),
};

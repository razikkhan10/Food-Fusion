/** reservations.api.ts - typed endpoints for the reservations domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { ReservationsRecord } from "../types";

export const reservationsApi = {
  list: (branchId: string) => api<ReservationsRecord[]>(`/branches/${branchId}/reservations`),
  get: (id: string) => api<ReservationsRecord>(`/reservations/${id}`),
};

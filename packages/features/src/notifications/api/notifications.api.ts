/** notifications.api.ts - typed endpoints for the notifications domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { NotificationsRecord } from "../types";

export const notificationsApi = {
  list: (branchId: string) => api<NotificationsRecord[]>(`/branches/${branchId}/notifications`),
  get: (id: string) => api<NotificationsRecord>(`/notifications/${id}`),
};

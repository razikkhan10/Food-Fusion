/** attendance.api.ts - typed endpoints for the attendance domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { AttendanceRecord } from "../types";

export const attendanceApi = {
  list: (branchId: string) => api<AttendanceRecord[]>(`/branches/${branchId}/attendance`),
  get: (id: string) => api<AttendanceRecord>(`/attendance/${id}`),
};

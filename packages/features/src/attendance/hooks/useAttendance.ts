"use client";
/** useAttendance.ts - TanStack Query hook for attendance. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { attendanceApi } from "../api/attendance.api";

export const attendanceKeys = {
  all: (branchId: string) => ["attendance", branchId] as const,
};

export function useAttendanceList(branchId: string) {
  return useQuery({
    queryKey: attendanceKeys.all(branchId),
    queryFn: () => attendanceApi.list(branchId),
    staleTime: 10_000,
  });
}

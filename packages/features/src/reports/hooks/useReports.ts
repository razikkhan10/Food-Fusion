"use client";
/** useReports.ts - TanStack Query hook for reports. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { reportsApi } from "../api/reports.api";

export const reportsKeys = {
  all: (branchId: string) => ["reports", branchId] as const,
};

export function useReportsList(branchId: string) {
  return useQuery({
    queryKey: reportsKeys.all(branchId),
    queryFn: () => reportsApi.list(branchId),
    staleTime: 10_000,
  });
}

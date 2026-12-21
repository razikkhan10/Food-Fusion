"use client";
/** useAudit.ts - TanStack Query hook for audit. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { auditApi } from "../api/audit.api";

export const auditKeys = {
  all: (branchId: string) => ["audit", branchId] as const,
};

export function useAuditList(branchId: string) {
  return useQuery({
    queryKey: auditKeys.all(branchId),
    queryFn: () => auditApi.list(branchId),
    staleTime: 10_000,
  });
}

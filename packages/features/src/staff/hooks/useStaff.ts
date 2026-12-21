"use client";
/** useStaff.ts - TanStack Query hook for staff. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { staffApi } from "../api/staff.api";

export const staffKeys = {
  all: (branchId: string) => ["staff", branchId] as const,
};

export function useStaffList(branchId: string) {
  return useQuery({
    queryKey: staffKeys.all(branchId),
    queryFn: () => staffApi.list(branchId),
    staleTime: 10_000,
  });
}

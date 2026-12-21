"use client";
/** useWastage.ts - TanStack Query hook for wastage. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { wastageApi } from "../api/wastage.api";

export const wastageKeys = {
  all: (branchId: string) => ["wastage", branchId] as const,
};

export function useWastageList(branchId: string) {
  return useQuery({
    queryKey: wastageKeys.all(branchId),
    queryFn: () => wastageApi.list(branchId),
    staleTime: 10_000,
  });
}

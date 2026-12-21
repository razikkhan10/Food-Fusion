"use client";
/** useKds.ts - TanStack Query hook for kds. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { kdsApi } from "../api/kds.api";

export const kdsKeys = {
  all: (branchId: string) => ["kds", branchId] as const,
};

export function useKdsList(branchId: string) {
  return useQuery({
    queryKey: kdsKeys.all(branchId),
    queryFn: () => kdsApi.list(branchId),
    staleTime: 10_000,
  });
}

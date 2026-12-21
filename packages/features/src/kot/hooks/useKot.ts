"use client";
/** useKot.ts - TanStack Query hook for kot. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { kotApi } from "../api/kot.api";

export const kotKeys = {
  all: (branchId: string) => ["kot", branchId] as const,
};

export function useKotList(branchId: string) {
  return useQuery({
    queryKey: kotKeys.all(branchId),
    queryFn: () => kotApi.list(branchId),
    staleTime: 10_000,
  });
}

"use client";
/** useBranches.ts - TanStack Query hook for branches. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { branchesApi } from "../api/branches.api";

export const branchesKeys = {
  all: (branchId: string) => ["branches", branchId] as const,
};

export function useBranchesList(branchId: string) {
  return useQuery({
    queryKey: branchesKeys.all(branchId),
    queryFn: () => branchesApi.list(branchId),
    staleTime: 10_000,
  });
}

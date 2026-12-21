"use client";
/** useTables.ts - TanStack Query hook for tables. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { tablesApi } from "../api/tables.api";

export const tablesKeys = {
  all: (branchId: string) => ["tables", branchId] as const,
};

export function useTablesList(branchId: string) {
  return useQuery({
    queryKey: tablesKeys.all(branchId),
    queryFn: () => tablesApi.list(branchId),
    staleTime: 10_000,
  });
}

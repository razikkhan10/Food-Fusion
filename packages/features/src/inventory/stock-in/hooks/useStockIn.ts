"use client";
/** useStockIn.ts - TanStack Query hook for stock-in. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { stockInApi } from "../api/stock-in.api";

export const stockInKeys = {
  all: (branchId: string) => ["stock-in", branchId] as const,
};

export function useStockInList(branchId: string) {
  return useQuery({
    queryKey: stockInKeys.all(branchId),
    queryFn: () => stockInApi.list(branchId),
    staleTime: 10_000,
  });
}

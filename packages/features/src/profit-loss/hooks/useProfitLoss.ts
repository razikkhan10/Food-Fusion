"use client";
/** useProfitLoss.ts - TanStack Query hook for profit-loss. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { profitLossApi } from "../api/profit-loss.api";

export const profitLossKeys = {
  all: (branchId: string) => ["profit-loss", branchId] as const,
};

export function useProfitLossList(branchId: string) {
  return useQuery({
    queryKey: profitLossKeys.all(branchId),
    queryFn: () => profitLossApi.list(branchId),
    staleTime: 10_000,
  });
}

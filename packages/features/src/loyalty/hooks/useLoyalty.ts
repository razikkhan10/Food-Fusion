"use client";
/** useLoyalty.ts - TanStack Query hook for loyalty. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { loyaltyApi } from "../api/loyalty.api";

export const loyaltyKeys = {
  all: (branchId: string) => ["loyalty", branchId] as const,
};

export function useLoyaltyList(branchId: string) {
  return useQuery({
    queryKey: loyaltyKeys.all(branchId),
    queryFn: () => loyaltyApi.list(branchId),
    staleTime: 10_000,
  });
}

"use client";
/** useBilling.ts - TanStack Query hook for billing. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { billingApi } from "../api/billing.api";

export const billingKeys = {
  all: (branchId: string) => ["billing", branchId] as const,
};

export function useBillingList(branchId: string) {
  return useQuery({
    queryKey: billingKeys.all(branchId),
    queryFn: () => billingApi.list(branchId),
    staleTime: 10_000,
  });
}

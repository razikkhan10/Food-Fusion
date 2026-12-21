"use client";
/** useSubscriptions.ts - TanStack Query hook for subscriptions. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { subscriptionsApi } from "../api/subscriptions.api";

export const subscriptionsKeys = {
  all: (branchId: string) => ["subscriptions", branchId] as const,
};

export function useSubscriptionsList(branchId: string) {
  return useQuery({
    queryKey: subscriptionsKeys.all(branchId),
    queryFn: () => subscriptionsApi.list(branchId),
    staleTime: 10_000,
  });
}

"use client";
/** useOrders.ts - TanStack Query hook for orders. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { ordersApi } from "../api/orders.api";

export const ordersKeys = {
  all: (branchId: string) => ["orders", branchId] as const,
};

export function useOrdersList(branchId: string) {
  return useQuery({
    queryKey: ordersKeys.all(branchId),
    queryFn: () => ordersApi.list(branchId),
    staleTime: 10_000,
  });
}

"use client";
/** usePurchaseOrders.ts - TanStack Query hook for purchase-orders. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { purchaseOrdersApi } from "../api/purchase-orders.api";

export const purchaseOrdersKeys = {
  all: (branchId: string) => ["purchase-orders", branchId] as const,
};

export function usePurchaseOrdersList(branchId: string) {
  return useQuery({
    queryKey: purchaseOrdersKeys.all(branchId),
    queryFn: () => purchaseOrdersApi.list(branchId),
    staleTime: 10_000,
  });
}

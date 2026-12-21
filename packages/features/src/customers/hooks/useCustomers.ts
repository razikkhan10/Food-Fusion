"use client";
/** useCustomers.ts - TanStack Query hook for customers. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { customersApi } from "../api/customers.api";

export const customersKeys = {
  all: (branchId: string) => ["customers", branchId] as const,
};

export function useCustomersList(branchId: string) {
  return useQuery({
    queryKey: customersKeys.all(branchId),
    queryFn: () => customersApi.list(branchId),
    staleTime: 10_000,
  });
}

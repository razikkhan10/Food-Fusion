"use client";
/** useSuppliers.ts - TanStack Query hook for suppliers. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { suppliersApi } from "../api/suppliers.api";

export const suppliersKeys = {
  all: (branchId: string) => ["suppliers", branchId] as const,
};

export function useSuppliersList(branchId: string) {
  return useQuery({
    queryKey: suppliersKeys.all(branchId),
    queryFn: () => suppliersApi.list(branchId),
    staleTime: 10_000,
  });
}

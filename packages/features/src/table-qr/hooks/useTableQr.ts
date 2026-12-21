"use client";
/** useTableQr.ts - TanStack Query hook for table-qr. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { tableQrApi } from "../api/table-qr.api";

export const tableQrKeys = {
  all: (branchId: string) => ["table-qr", branchId] as const,
};

export function useTableQrList(branchId: string) {
  return useQuery({
    queryKey: tableQrKeys.all(branchId),
    queryFn: () => tableQrApi.list(branchId),
    staleTime: 10_000,
  });
}

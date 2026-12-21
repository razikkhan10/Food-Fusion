"use client";
/** useMaterials.ts - TanStack Query hook for materials. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { materialsApi } from "../api/materials.api";

export const materialsKeys = {
  all: (branchId: string) => ["materials", branchId] as const,
};

export function useMaterialsList(branchId: string) {
  return useQuery({
    queryKey: materialsKeys.all(branchId),
    queryFn: () => materialsApi.list(branchId),
    staleTime: 10_000,
  });
}

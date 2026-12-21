"use client";
/** useBranding.ts - TanStack Query hook for branding. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { brandingApi } from "../api/branding.api";

export const brandingKeys = {
  all: (branchId: string) => ["branding", branchId] as const,
};

export function useBrandingList(branchId: string) {
  return useQuery({
    queryKey: brandingKeys.all(branchId),
    queryFn: () => brandingApi.list(branchId),
    staleTime: 10_000,
  });
}

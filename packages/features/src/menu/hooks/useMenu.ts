"use client";
/** useMenu.ts - TanStack Query hook for menu. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { menuApi } from "../api/menu.api";

export const menuKeys = {
  all: (branchId: string) => ["menu", branchId] as const,
};

export function useMenuList(branchId: string) {
  return useQuery({
    queryKey: menuKeys.all(branchId),
    queryFn: () => menuApi.list(branchId),
    staleTime: 10_000,
  });
}

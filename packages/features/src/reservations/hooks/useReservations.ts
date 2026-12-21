"use client";
/** useReservations.ts - TanStack Query hook for reservations. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { reservationsApi } from "../api/reservations.api";

export const reservationsKeys = {
  all: (branchId: string) => ["reservations", branchId] as const,
};

export function useReservationsList(branchId: string) {
  return useQuery({
    queryKey: reservationsKeys.all(branchId),
    queryFn: () => reservationsApi.list(branchId),
    staleTime: 10_000,
  });
}

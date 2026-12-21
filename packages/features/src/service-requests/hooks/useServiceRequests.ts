"use client";
/** useServiceRequests.ts - TanStack Query hook for service-requests. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { serviceRequestsApi } from "../api/service-requests.api";

export const serviceRequestsKeys = {
  all: (branchId: string) => ["service-requests", branchId] as const,
};

export function useServiceRequestsList(branchId: string) {
  return useQuery({
    queryKey: serviceRequestsKeys.all(branchId),
    queryFn: () => serviceRequestsApi.list(branchId),
    staleTime: 10_000,
  });
}

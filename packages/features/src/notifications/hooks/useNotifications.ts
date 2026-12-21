"use client";
/** useNotifications.ts - TanStack Query hook for notifications. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { notificationsApi } from "../api/notifications.api";

export const notificationsKeys = {
  all: (branchId: string) => ["notifications", branchId] as const,
};

export function useNotificationsList(branchId: string) {
  return useQuery({
    queryKey: notificationsKeys.all(branchId),
    queryFn: () => notificationsApi.list(branchId),
    staleTime: 10_000,
  });
}

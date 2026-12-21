"use client";
/** useFeedback.ts - TanStack Query hook for feedback. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { feedbackApi } from "../api/feedback.api";

export const feedbackKeys = {
  all: (branchId: string) => ["feedback", branchId] as const,
};

export function useFeedbackList(branchId: string) {
  return useQuery({
    queryKey: feedbackKeys.all(branchId),
    queryFn: () => feedbackApi.list(branchId),
    staleTime: 10_000,
  });
}

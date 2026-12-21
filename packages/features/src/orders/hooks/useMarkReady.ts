"use client";
/** useMarkReady - chef marks an order ready. Invalidates the orders cache so every list refreshes. */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiSend } from "@ff/api-client";

export function useMarkReady(branchId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (orderId: string) => apiSend(`/orders/${orderId}/ready`, "POST"),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["orders", branchId] }),
  });
}

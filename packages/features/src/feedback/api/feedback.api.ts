/** feedback.api.ts - typed endpoints for the feedback domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { FeedbackRecord } from "../types";

export const feedbackApi = {
  list: (branchId: string) => api<FeedbackRecord[]>(`/branches/${branchId}/feedback`),
  get: (id: string) => api<FeedbackRecord>(`/feedback/${id}`),
};

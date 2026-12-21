/** recipes.api.ts - typed endpoints for the recipes domain (all HTTP goes through @ff/api-client). */
import { api } from "@ff/api-client";
import type { RecipesRecord } from "../types";

export const recipesApi = {
  list: (branchId: string) => api<RecipesRecord[]>(`/branches/${branchId}/recipes`),
  get: (id: string) => api<RecipesRecord>(`/recipes/${id}`),
};

"use client";
/** useRecipes.ts - TanStack Query hook for recipes. Query key pattern: [domain, branchId, ...filters]. */
import { useQuery } from "@tanstack/react-query";
import { recipesApi } from "../api/recipes.api";

export const recipesKeys = {
  all: (branchId: string) => ["recipes", branchId] as const,
};

export function useRecipesList(branchId: string) {
  return useQuery({
    queryKey: recipesKeys.all(branchId),
    queryFn: () => recipesApi.list(branchId),
    staleTime: 10_000,
  });
}

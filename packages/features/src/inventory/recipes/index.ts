// Public entry of the "recipes" domain. Apps import ONLY from here (@ff/features/recipes).
// Purpose: Dish recipes (auto-deduction source).
export * from "./types";
export * from "./api/recipes.api";
export * from "./schemas/recipes.schema";
export * from "./hooks/useRecipes";
export * from "./components/RecipesPanel";

// Public entry of the "materials" domain. Apps import ONLY from here (@ff/features/materials).
// Purpose: Raw materials + low-stock logic.
export * from "./types";
export * from "./api/materials.api";
export * from "./schemas/materials.schema";
export * from "./hooks/useMaterials";
export * from "./components/MaterialsPanel";
export * from "./utils/low-stock";

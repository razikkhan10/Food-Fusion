// Public entry of the "tables" domain. Apps import ONLY from here (@ff/features/tables).
// Purpose: TableCard, TableStatusBadge, floor map.
export * from "./types";
export * from "./api/tables.api";
export * from "./schemas/tables.schema";
export * from "./hooks/useTables";
export * from "./components/TablesPanel";
export * from "./components/TableStatusBadge";
export * from "./components/TableCard";

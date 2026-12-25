import type { ComponentPropsWithoutRef } from "react";

// Use the same accessible surface for interactive feature sections and menu tiles.
export function Card({
  as: Tag = "section",
  className,
  ...props
}: ComponentPropsWithoutRef<"section"> & { as?: "section" | "article" }) {
  return <Tag {...props} className={className ? `cashier-card ${className}` : "cashier-card"} />;
}

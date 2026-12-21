/**
 * SuppliersScreen.tsx - Suppliers.
 * Screen COMPOSITION for the Inventory role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function SuppliersScreen() {
  return (
    <div>
      <PageHeader title="Suppliers" description="Suppliers" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

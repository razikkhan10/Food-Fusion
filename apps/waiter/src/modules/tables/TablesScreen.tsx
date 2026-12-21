/**
 * TablesScreen.tsx - Assigned tables.
 * Screen COMPOSITION for the Waiter role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function TablesScreen() {
  return (
    <div>
      <PageHeader title="Tables" description="Assigned tables" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

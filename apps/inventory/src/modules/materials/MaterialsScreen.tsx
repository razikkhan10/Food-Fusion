/**
 * MaterialsScreen.tsx - Raw materials.
 * Screen COMPOSITION for the Inventory role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function MaterialsScreen() {
  return (
    <div>
      <PageHeader title="Materials" description="Raw materials" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

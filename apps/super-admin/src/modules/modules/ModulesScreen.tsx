/**
 * ModulesScreen.tsx - Turn modules ON/OFF per restaurant.
 * Screen COMPOSITION for the Super Admin role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function ModulesScreen() {
  return (
    <div>
      <PageHeader title="Modules" description="Turn modules ON/OFF per restaurant" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

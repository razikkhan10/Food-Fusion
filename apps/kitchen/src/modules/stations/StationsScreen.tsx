/**
 * StationsScreen.tsx - Station view.
 * Screen COMPOSITION for the Kitchen (KDS) role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function StationsScreen() {
  return (
    <div>
      <PageHeader title="Stations" description="Station view" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

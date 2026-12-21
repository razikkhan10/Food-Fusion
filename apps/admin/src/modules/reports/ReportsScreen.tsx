/**
 * ReportsScreen.tsx - Sales / payment / category reports.
 * Screen COMPOSITION for the Admin role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function ReportsScreen() {
  return (
    <div>
      <PageHeader title="Reports" description="Sales / payment / category reports" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

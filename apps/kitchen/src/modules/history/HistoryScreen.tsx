/**
 * HistoryScreen.tsx - Completed KOT history.
 * Screen COMPOSITION for the Kitchen (KDS) role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function HistoryScreen() {
  return (
    <div>
      <PageHeader title="History" description="Completed KOT history" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

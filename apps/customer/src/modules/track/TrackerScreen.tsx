/**
 * TrackerScreen.tsx - Live order tracker + service bells.
 * Screen COMPOSITION for the Customer role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function TrackerScreen() {
  return (
    <div>
      <PageHeader title="Tracker" description="Live order tracker + service bells" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

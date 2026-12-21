/**
 * BoardScreen.tsx - KDS board: New / Preparing / Ready / Delayed.
 * Screen COMPOSITION for the Kitchen (KDS) role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function BoardScreen() {
  return (
    <div>
      <PageHeader title="Board" description="KDS board: New / Preparing / Ready / Delayed" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

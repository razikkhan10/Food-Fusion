/**
 * MenuStockScreen.tsx - Menu stock ON/OFF.
 * Screen COMPOSITION for the Manager role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function MenuStockScreen() {
  return (
    <div>
      <PageHeader title="Menu Stock" description="Menu stock ON/OFF" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

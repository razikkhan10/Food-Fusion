/**
 * PosScreen.tsx - POS - take orders.
 * Screen COMPOSITION for the Cashier role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function PosScreen() {
  return (
    <div>
      <PageHeader title="Pos" description="POS - take orders" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

/**
 * TakeOrderScreen.tsx - Take an order at the table.
 * Screen COMPOSITION for the Waiter role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function TakeOrderScreen() {
  return (
    <div>
      <PageHeader title="Take Order" description="Take an order at the table" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

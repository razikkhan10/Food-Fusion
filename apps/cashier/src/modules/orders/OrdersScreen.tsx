/**
 * OrdersScreen.tsx - Orders list.
 * Screen COMPOSITION for the Cashier role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function OrdersScreen() {
  return (
    <div>
      <PageHeader title="Orders" description="Orders list" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

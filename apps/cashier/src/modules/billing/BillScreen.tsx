/**
 * BillScreen.tsx - Billing + split payment.
 * Screen COMPOSITION for the Cashier role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function BillScreen() {
  return (
    <div>
      <PageHeader title="Bill" description="Billing + split payment" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

/**
 * BillScreen.tsx - Bill + Pay (Razorpay).
 * Screen COMPOSITION for the Customer role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function BillScreen() {
  return (
    <div>
      <PageHeader title="Bill" description="Bill + Pay (Razorpay)" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

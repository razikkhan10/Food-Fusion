/**
 * OrderVoidScreen.tsx - Approve / reject order void requests.
 * Screen COMPOSITION for the Manager role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function OrderVoidScreen() {
  return (
    <div>
      <PageHeader title="Order Void" description="Approve / reject order void requests" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

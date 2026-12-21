/**
 * SubscriptionScreen.tsx - Plan and billing.
 * Screen COMPOSITION for the Admin role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function SubscriptionScreen() {
  return (
    <div>
      <PageHeader title="Subscription" description="Plan and billing" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

/**
 * ServiceRequestsScreen.tsx - Customer service bells.
 * Screen COMPOSITION for the Waiter role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function ServiceRequestsScreen() {
  return (
    <div>
      <PageHeader title="Service Requests" description="Customer service bells" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

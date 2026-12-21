/**
 * ReadyOrdersScreen.tsx - Ready orders to serve.
 * Screen COMPOSITION for the Waiter role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function ReadyOrdersScreen() {
  return (
    <div>
      <PageHeader title="Ready Orders" description="Ready orders to serve" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

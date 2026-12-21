/**
 * CartScreen.tsx - Cart.
 * Screen COMPOSITION for the Customer role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function CartScreen() {
  return (
    <div>
      <PageHeader title="Cart" description="Cart" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

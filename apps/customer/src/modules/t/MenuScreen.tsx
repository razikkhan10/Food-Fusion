/**
 * MenuScreen.tsx - QR entry: menu, voice order, filters.
 * Screen COMPOSITION for the Customer role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function MenuScreen() {
  return (
    <div>
      <PageHeader title="Menu" description="QR entry: menu, voice order, filters" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

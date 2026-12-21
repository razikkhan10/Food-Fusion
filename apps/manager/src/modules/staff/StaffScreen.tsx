/**
 * StaffScreen.tsx - Staff list + create (auto Role ID).
 * Screen COMPOSITION for the Manager role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function StaffScreen() {
  return (
    <div>
      <PageHeader title="Staff" description="Staff list + create (auto Role ID)" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

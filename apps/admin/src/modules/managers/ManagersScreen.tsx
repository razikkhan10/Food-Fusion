/**
 * ManagersScreen.tsx - Create and manage managers.
 * Screen COMPOSITION for the Admin role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function ManagersScreen() {
  return (
    <div>
      <PageHeader title="Managers" description="Create and manage managers" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

/**
 * BranchRequestsScreen.tsx - Branch requests from restaurants.
 * Screen COMPOSITION for the Super Admin role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function BranchRequestsScreen() {
  return (
    <div>
      <PageHeader title="Branch Requests" description="Branch requests from restaurants" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

/**
 * FloorsScreen.tsx - Floors, tables and QR print.
 * Screen COMPOSITION for the Manager role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function FloorsScreen() {
  return (
    <div>
      <PageHeader title="Floors" description="Floors, tables and QR print" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

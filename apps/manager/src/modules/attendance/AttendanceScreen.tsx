/**
 * AttendanceScreen.tsx - Attendance logs.
 * Screen COMPOSITION for the Manager role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function AttendanceScreen() {
  return (
    <div>
      <PageHeader title="Attendance" description="Attendance logs" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

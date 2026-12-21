/**
 * Route: /dashboard  -  Stock dashboard + low-stock alerts.
 * Routing only: the actual screen lives in src/modules/dashboard/DashboardScreen.tsx
 */
import { DashboardScreen } from "@/modules/dashboard/DashboardScreen";

export default function Page() {
  return <DashboardScreen />;
}

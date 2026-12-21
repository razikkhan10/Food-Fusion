/**
 * Route: /payments  -  SaaS payments (Razorpay).
 * Routing only: the actual screen lives in src/modules/payments/PaymentsScreen.tsx
 */
import { PaymentsScreen } from "@/modules/payments/PaymentsScreen";

export default function Page() {
  return <PaymentsScreen />;
}

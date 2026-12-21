/**
 * Route: /order-void  -  Approve / reject order void requests.
 * Routing only: the actual screen lives in src/modules/order-void/OrderVoidScreen.tsx
 */
import { OrderVoidScreen } from "@/modules/order-void/OrderVoidScreen";

export default function Page() {
  return <OrderVoidScreen />;
}

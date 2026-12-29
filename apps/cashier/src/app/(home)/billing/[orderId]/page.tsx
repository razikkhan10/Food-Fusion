/**
 * Route: /billing/[orderId]  -  Billing + split payment.
 * Routing only: the actual screen lives in src/modules/billing/BillScreen.tsx
 */
import { FeaturePlaceholder } from "@/components/features/FeaturePlaceholder";

export default async function Page({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params; // Next.js 16: params is a Promise
  void orderId; // TODO: pass to the screen / fetch data
  return <FeaturePlaceholder title="Bill" description="Billing + split payment" />;
}

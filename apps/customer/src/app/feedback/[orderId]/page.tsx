/**
 * Route: /feedback/[orderId]  -  Rating + Google review.
 * Routing only: the actual screen lives in src/modules/feedback/FeedbackScreen.tsx
 */
import { FeedbackScreen } from "@/modules/feedback/FeedbackScreen";

export default async function Page({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params; // Next.js 16: params is a Promise
  void orderId; // TODO: pass to the screen / fetch data
  return <FeedbackScreen />;
}

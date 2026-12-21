/**
 * Route: /track/[orderId]  -  Live order tracker + service bells.
 * Routing only: the actual screen lives in src/modules/track/TrackerScreen.tsx
 */
import { TrackerScreen } from "@/modules/track/TrackerScreen";

export default async function Page({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params; // Next.js 16: params is a Promise
  void orderId; // TODO: pass to the screen / fetch data
  return <TrackerScreen />;
}

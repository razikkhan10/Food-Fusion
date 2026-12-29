// Cashier home.
import { Home } from "@/components/features/Home";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string | string[] }>;
}) {
  const { order } = await searchParams;
  const orderId = typeof order === "string" ? Number(order) : 0;
  return (
    <Home selectedOrderId={Number.isSafeInteger(orderId) && orderId > 0 ? orderId : undefined} />
  );
}

import { HomeScreen } from "@/modules/home/HomeScreen";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string | string[] }>;
}) {
  const { order } = await searchParams;
  const orderId = typeof order === "string" ? Number(order) : 0;
  return (
    <HomeScreen
      selectedOrderId={Number.isSafeInteger(orderId) && orderId > 0 ? orderId : undefined}
    />
  );
}

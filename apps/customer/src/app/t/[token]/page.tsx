/**
 * Route: /t/[token]  -  QR entry: menu, voice order, filters.
 * Routing only: the actual screen lives in src/modules/t/MenuScreen.tsx
 */
import { MenuScreen } from "@/modules/t/MenuScreen";

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params; // Next.js 16: params is a Promise
  void token; // TODO: pass to the screen / fetch data
  return <MenuScreen />;
}

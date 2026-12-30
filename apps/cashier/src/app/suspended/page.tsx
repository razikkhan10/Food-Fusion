/** suspended/page.tsx - shown when the restaurant's subscription is suspended (planStatus === "suspended"). */
// Show the existing subscription status screen for a suspended Cashier account.
export default function Suspended() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-2 p-6 text-center">
      <h1 className="text-2xl font-semibold">Subscription suspended</h1>
      <p className="text-gray-600">Please contact your restaurant owner or Food Fusion support.</p>
    </main>
  );
}

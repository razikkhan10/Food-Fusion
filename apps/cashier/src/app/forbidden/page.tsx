/** forbidden/page.tsx - proxy.ts redirects here when the logged-in role does not belong to this app. */
// Show the access status screen when the current role cannot open Cashier.
export default function Forbidden() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-2 p-6 text-center">
      <h1 className="text-2xl font-semibold">Access denied</h1>
      <p className="text-gray-600">
        Your role cannot open this app. Please use the app for your role.
      </p>
    </main>
  );
}

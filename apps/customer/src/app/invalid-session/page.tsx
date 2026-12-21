/** invalid-session/page.tsx - shown if the QR token is missing/expired. Ask the customer to re-scan the table QR. */
export default function InvalidSession() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-2 p-6 text-center">
      <h1 className="text-xl font-semibold">QR session expired</h1>
      <p className="text-gray-600">Please scan the QR code on your table again.</p>
    </main>
  );
}

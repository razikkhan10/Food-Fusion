/** loader.tsx - simple accessible spinner for loading states. */
export function Loader({ label = "Loading" }: { label?: string }) {
  return (
    <div role="status" aria-label={label} className="flex justify-center p-6">
      <span className="size-6 animate-spin rounded-full border-2 border-gray-300 border-t-brand" />
    </div>
  );
}

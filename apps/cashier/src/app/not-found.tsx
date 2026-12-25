/** not-found.tsx - shown for unknown URLs. */
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-3">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <Link href="/" className="text-brand underline">
        Go home
      </Link>
    </div>
  );
}

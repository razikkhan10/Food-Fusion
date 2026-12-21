"use client";
/** error.tsx - catches runtime errors in any page below and offers a retry. */
import { ErrorState } from "@ff/ui";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="p-6">
      <ErrorState message="Something went wrong. Please try again." onRetry={reset} />
    </div>
  );
}

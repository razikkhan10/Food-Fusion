/**
 * FeedbackScreen.tsx - Rating + Google review.
 * Screen COMPOSITION for the Customer role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function FeedbackScreen() {
  return (
    <div>
      <PageHeader title="Feedback" description="Rating + Google review" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

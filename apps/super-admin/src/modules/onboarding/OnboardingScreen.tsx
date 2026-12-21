/**
 * OnboardingScreen.tsx - Onboarding wizard for a new restaurant.
 * Screen COMPOSITION for the Super Admin role: put layout + wiring here and reuse domain components
 * from @ff/features/<domain>. Reusable business logic must NOT live here (put it in packages/features).
 */
import { PageHeader } from "@ff/ui";

export function OnboardingScreen() {
  return (
    <div>
      <PageHeader title="Onboarding" description="Onboarding wizard for a new restaurant" />
      {/* TODO: compose @ff/features components here (loading / error / empty states required). */}
    </div>
  );
}

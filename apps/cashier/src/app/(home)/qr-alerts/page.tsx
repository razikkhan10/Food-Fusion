// Shares the placeholder screen for this route.
import { FeaturePlaceholder } from "@/components/features/FeaturePlaceholder";

// Render this route's heading through the shared placeholder.
export default function Page() {
  return <FeaturePlaceholder title="Qr Alerts" description="Alerts from customer QR orders" />;
}

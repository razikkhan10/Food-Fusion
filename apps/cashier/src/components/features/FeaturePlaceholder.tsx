// Shows the heading for a feature screen that has no workspace UI yet.
import { PageHeader } from "@ff/ui";

// Provide the shared page heading for a route whose dedicated screen is still a placeholder.
export function FeaturePlaceholder({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <PageHeader title={title} description={description} />
    </div>
  );
}

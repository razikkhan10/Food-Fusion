// Shows the heading for a feature screen that has no workspace UI yet.
import { PageHeader } from "@ff/ui";

export function FeaturePlaceholder({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <PageHeader title={title} description={description} />
    </div>
  );
}

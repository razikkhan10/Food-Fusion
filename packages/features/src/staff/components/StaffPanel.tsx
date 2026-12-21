/**
 * StaffPanel.tsx - starter panel for the staff domain.
 * Role apps compose domain components inside apps/<role>/src/modules/*.
 */
export function StaffPanel({ title = "Staff" }: { title?: string }) {
  return (
    <section aria-label={title} className="rounded-lg border bg-white p-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-sm text-gray-500">Staff form, auto Role ID display</p>
    </section>
  );
}

/**
 * MenuPanel.tsx - starter panel for the menu domain.
 * Role apps compose domain components inside apps/<role>/src/modules/*.
 */
export function MenuPanel({ title = "Menu" }: { title?: string }) {
  return (
    <section aria-label={title} className="rounded-lg border bg-white p-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-sm text-gray-500">Dishes, variations, add-ons, stock toggle</p>
    </section>
  );
}

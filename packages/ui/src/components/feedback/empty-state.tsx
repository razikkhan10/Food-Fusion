/** empty-state.tsx - shown when a list has no data (Definition of Done: loading/error/EMPTY states). */
export function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-lg border border-dashed p-8 text-center">
      <p className="font-medium">{title}</p>
      {hint && <p className="text-sm text-gray-500">{hint}</p>}
    </div>
  );
}

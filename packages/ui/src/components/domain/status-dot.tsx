/** status-dot.tsx - coloured dot + label (online/offline, stock ok/low, etc). */
import { cn } from "../../lib/cn";

const TONE = { ok: "bg-green-500", warn: "bg-yellow-500", bad: "bg-red-500", idle: "bg-gray-400" } as const;

export function StatusDot({ tone, label }: { tone: keyof typeof TONE; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm">
      <span aria-hidden className={cn("size-2 rounded-full", TONE[tone])} />
      {label}
    </span>
  );
}

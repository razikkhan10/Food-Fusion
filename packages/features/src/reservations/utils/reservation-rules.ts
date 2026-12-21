/**
 * reservation-rules.ts - double-booking check + reminder stage (2 hr / 30 min before arrival).
 * Times are epoch milliseconds so the logic is timezone-safe and easy to test.
 */
export interface Slot {
  tableId: string;
  startAt: number;
}

const DEFAULT_DURATION_MIN = 90;
const MIN = 60_000;

/** True if `candidate` overlaps an existing booking on the same table. */
export function hasDoubleBooking(existing: Slot[], candidate: Slot, durationMin = DEFAULT_DURATION_MIN): boolean {
  const len = durationMin * MIN;
  return existing.some(
    (s) => s.tableId === candidate.tableId && candidate.startAt < s.startAt + len && s.startAt < candidate.startAt + len,
  );
}

export type ReminderStage = "2h" | "30m" | null;

/** Which reminder is due right now? (the backend scheduler sends it; UI uses this to highlight). */
export function getReminderStage(now: number, startAt: number): ReminderStage {
  const diff = startAt - now;
  if (diff <= 0) return null;
  if (diff <= 30 * MIN) return "30m";
  if (diff <= 120 * MIN) return "2h";
  return null;
}

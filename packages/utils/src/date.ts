/** date.ts - date helpers built on date-fns (used for report filters and reservations). */
import { endOfDay, format, startOfDay, subDays } from "date-fns";

export const formatDate = (d: Date | number): string => format(d, "dd MMM yyyy");
export const formatTime = (d: Date | number): string => format(d, "hh:mm a");

/** Preset ranges for report filters: Today / Last 7 days. */
export const todayRange = (now = new Date()) => ({ from: startOfDay(now), to: endOfDay(now) });
export const lastNDaysRange = (n: number, now = new Date()) => ({
  from: startOfDay(subDays(now, n - 1)),
  to: endOfDay(now),
});

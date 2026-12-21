/**
 * ReservationsPanel.tsx - starter panel for the reservations domain.
 * Role apps compose domain components inside apps/<role>/src/modules/*.
 */
export function ReservationsPanel({ title = "Reservations" }: { title?: string }) {
  return (
    <section aria-label={title} className="rounded-lg border bg-white p-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-sm text-gray-500">Reservation form, 2hr/30min alerts, no-show, double-booking check</p>
    </section>
  );
}

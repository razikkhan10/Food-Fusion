// Provides the branded assistant artwork.
/** Foreground artwork only. The parent button owns the colour, size and interaction. */
// Draw the helper icon using the caller's inherited icon color.
export function HelperIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-full"
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.65}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M32 39V28m45 11V28" />
      <circle cx="32" cy="25" r="2.8" />
      <circle cx="77" cy="25" r="2.8" />
      <path d="M79 45a25 25 0 0 0-50 4q0 20 20 20h11M50 35h8m-6-4h4" />
      <path d="M70 41q-3-2-8-2H46a12 12 0 0 0 0 24h9" />
      <circle cx="44" cy="50" r="2.8" />
      <path d="m50 55 4 2m-9 12q-6 2-6 9l1 10q1 6 7 6h15q6 0 6-6l1-12q0-4-3-6m-26 18h9m8 0h11m-21 6q1 6 5 6h4q4 0 5-6m-12-24v4a4 4 0 0 0 8 0v-4m11 8q6 1 10-4m-10 9q8 1 14-6" />
      <circle cx="68" cy="56" r="14.5" />
      <path d="M62 50q2-4 7-4m11 18 8 8c3 3-1 7-4 5l-9-9" />
    </svg>
  );
}

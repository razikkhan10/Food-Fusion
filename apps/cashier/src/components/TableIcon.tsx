// Renders table illustrations used by the cashier screens.
import { useId } from "react";

/** The overhead table is independent of the card, its status and customer data. */
export function TableIcon() {
  const id = useId();
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className="mx-auto aspect-square w-[66%]">
      <defs>
        <linearGradient id={id + "wood"} x2="0.15" y2="1">
          <stop stopColor="#ce9767" />
          <stop offset=".5" stopColor="#edbd8c" />
          <stop offset="1" stopColor="#f1ca9c" />
        </linearGradient>
        <radialGradient id={id + "seat"}>
          <stop stopColor="#525052" />
          <stop offset="1" stopColor="#232122" />
        </radialGradient>
        <clipPath id={id + "top"}>
          <circle cx="50" cy="50" r="28" />
        </clipPath>
      </defs>
      {[0, 90, 180, 270].map((angle) => (
        <g key={angle} transform={"rotate(" + angle + " 50 50)"}>
          <path
            d="M38 17C38 4 62 4 62 17M39 12l3 7m19-7-3 7"
            stroke="#996343"
            fill="none"
            strokeWidth="1.9"
          />
          <path d="M41 10Q50 4 59 10" stroke="#dda979" fill="none" />
          <circle cx="50" cy="25" r="12" fill={"url(#" + id + "seat)"} stroke="#825637" />
          <path d="M39 22Q50 8 61 22" fill="none" stroke="#66574e" />
        </g>
      ))}
      <g transform="rotate(49 50 50)" clipPath={"url(#" + id + "top)"}>
        <circle cx="50" cy="50" r="28" fill={"url(#" + id + "wood)"} />
        {[29, 38, 51, 61, 70].map((y, i) => (
          <g key={y} transform={"translate(0 " + y + ")"}>
            <path d="M20 0H80" stroke="#ab7549" strokeWidth=".55" opacity=".32" />
            <path d="M20 1H80" stroke="#fff6dc" strokeWidth=".75" opacity=".5" />
            <path
              d="M20 4Q43 1 58 4T80 4M23 6Q32 5 64 6"
              fill="none"
              stroke="#9c6c42"
              strokeWidth=".34"
              opacity=".4"
            />
            <ellipse
              cx={35 + ((i * 17) % 31)}
              cy="4"
              rx="1.7"
              ry=".85"
              fill="#9c693d"
              opacity=".38"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

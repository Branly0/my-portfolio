"use client";

import { useSeason } from "./useSeason";

const COLORS = ["#ef4444", "#facc15", "#22c55e", "#3b82f6"];
const BULBS = 11;

// A string of twinkling lights hanging above the top edge of the profile card.
// The wire is drawn as one SVG stretched to the card width; each bulb hangs at the
// lowest point of a scallop (y = 8px), so the bulbs never get stretched.
export default function ChristmasLights() {
  const season = useSeason();
  if (season !== "christmas") return null;

  const w = 100 / BULBS;
  const wire = Array.from(
    { length: BULBS },
    (_, i) => `Q ${(i + 0.5) * w} 14 ${(i + 1) * w} 2`,
  ).join(" ");

  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-3 top-[22px] z-10 h-5">
      <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        <path
          d={`M 0 2 ${wire}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          className="text-neutral-600"
        />
      </svg>
      {Array.from({ length: BULBS }, (_, i) => {
        const color = COLORS[i % COLORS.length];
        return (
          <span
            key={i}
            className="absolute top-[7px] flex -translate-x-1/2 flex-col items-center"
            style={{ left: `${(i + 0.5) * w}%` }}
          >
            <span className="h-[3px] w-[5px] rounded-[1px] bg-neutral-500" />
            <span
              className="h-[11px] w-[7px] rounded-full motion-safe:animate-[twinkle_1.8s_ease-in-out_infinite]"
              style={{
                backgroundColor: color,
                boxShadow: `0 0 8px 2px ${color}88`,
                animationDelay: `${(i * 0.37) % 1.8}s`,
              }}
            />
          </span>
        );
      })}
    </div>
  );
}

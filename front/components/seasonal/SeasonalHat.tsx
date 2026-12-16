"use client";

import { PARTY_HAT, SANTA_HAT, svgDataUri } from "@/lib/seasonalArt";
import { useSeason } from "./useSeason";

// Sits on the profile photo. The drawings and their positions live in lib/seasonalArt.ts
// (shared with the link preview image): adjust them there if the photo changes.
export default function SeasonalHat() {
  const season = useSeason();
  const hat = season === "christmas" ? SANTA_HAT : season === "newyear" ? PARTY_HAT : null;
  if (!hat) return null;

  return (
    // A plain <img>: it's a small inline SVG, there's nothing for next/image to optimise.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={svgDataUri(hat.svg)}
      alt=""
      aria-hidden
      className="pointer-events-none absolute max-w-none drop-shadow-[0_3px_4px_rgba(0,0,0,0.35)] motion-safe:animate-[hat-drop_0.6s_ease-out]"
      style={{ width: hat.width, left: hat.left, top: hat.top, rotate: `${hat.rotate}deg` }}
    />
  );
}

"use client";

import { Snowflake, Sparkles } from "lucide-react";
import { setEffectsEnabled, useEffectsPreference, useReducedMotion, useSeason } from "./useSeason";

// Small round button next to the theme toggle: switches the snow / fireworks on and off.
// Only shown while a seasonal theme is active.
export default function EffectsToggle() {
  const season = useSeason();
  const on = useEffectsPreference();
  const reduced = useReducedMotion();
  if (!season) return null;

  const Icon = season === "christmas" ? Snowflake : Sparkles;
  const what = season === "christmas" ? "snow" : "fireworks";
  const active = on && !reduced;
  const title = reduced
    ? "Animations are off because your device asks for reduced motion"
    : `Turn ${what} ${on ? "off" : "on"}`;

  return (
    <button
      type="button"
      onClick={() => setEffectsEnabled(!on)}
      disabled={reduced}
      aria-pressed={active}
      aria-label={title}
      title={title}
      className={`relative flex size-9 items-center justify-center rounded-full border transition active:scale-90 disabled:cursor-not-allowed disabled:opacity-50 ${
        active
          ? "border-sky-500/40 bg-sky-500/10 text-sky-500 hover:bg-sky-500/20"
          : "border-neutral-700 text-neutral-500 hover:bg-neutral-800 hover:text-neutral-300"
      }`}
    >
      <Icon className="size-4" />
      {!active && (
        <span aria-hidden className="absolute h-px w-5 rotate-45 bg-current" />
      )}
    </button>
  );
}

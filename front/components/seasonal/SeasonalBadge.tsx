"use client";

import { useEffect, useState, type ReactNode } from "react";
import { PartyPopper, Sparkles, TreePine } from "lucide-react";
import { newYearFor, newYearMidnight, now } from "@/lib/season";
import { useSeason } from "./useSeason";

/** Fired when the New Year countdown reaches zero; SeasonalEffects replays the fireworks. */
export const MIDNIGHT_EVENT = "seasonal:new-year";

// Small pill in the top-left corner of the profile card.
export default function SeasonalBadge({ className = "" }: { className?: string }) {
  const season = useSeason();
  if (season === "christmas") {
    return (
      <Pill className={`border-red-500/30 bg-red-500/10 text-red-500 ${className}`}>
        <TreePine className="size-3.5 text-green-500" />
        Merry Christmas!
      </Pill>
    );
  }
  if (season === "newyear") return <NewYearBadge className={className} />;
  return null;
}

function NewYearBadge({ className }: { className: string }) {
  const [start] = useState(() => now());
  const year = newYearFor(start);
  const target = newYearMidnight(start);
  const [left, setLeft] = useState(() => target - start.getTime());

  useEffect(() => {
    if (target - now().getTime() <= 0) return;
    const id = setInterval(() => {
      const ms = target - now().getTime();
      setLeft(ms);
      if (ms <= 0) {
        clearInterval(id);
        window.dispatchEvent(new Event(MIDNIGHT_EVENT));
      }
    }, 1000);
    return () => clearInterval(id);
  }, [target]);

  const style = `border-amber-500/30 bg-amber-500/10 text-amber-500 ${className}`;

  if (left > 0) {
    return (
      <Pill className={style} label={`Countdown to ${year}`}>
        <Sparkles className="size-3.5" />
        <span>
          {year} in <span className="font-mono tabular-nums">{formatCountdown(left)}</span>
        </span>
      </Pill>
    );
  }
  return (
    <Pill className={style}>
      <PartyPopper className="size-3.5" />
      Happy New Year {year}!
    </Pill>
  );
}

function Pill({ children, className, label }: { children: ReactNode; className: string; label?: string }) {
  return (
    <p
      aria-label={label}
      className={`flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold motion-safe:animate-[fade-in_0.5s_ease-out] ${className}`}
    >
      {children}
    </p>
  );
}

function formatCountdown(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(total / 86400);
  const h = Math.floor((total % 86400) / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d > 0 ? `${d}d ` : ""}${pad(h)}:${pad(m)}:${pad(s)}`;
}

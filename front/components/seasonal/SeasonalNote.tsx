"use client";

import { useState } from "react";
import { Gift, PartyPopper } from "lucide-react";
import { newYearFor, now, type Season } from "@/lib/season";
import { useSeason } from "./useSeason";

// A short holiday wish shown in the footer during the seasonal themes.
export default function SeasonalNote() {
  const season = useSeason();
  // useSeason is null on the server, so the date is only ever read in the browser.
  return season ? <Note season={season} /> : null;
}

function Note({ season }: { season: Season }) {
  const [year] = useState(() => newYearFor(now()));
  const christmas = season === "christmas";
  const Icon = christmas ? Gift : PartyPopper;
  return (
    <p
      className={`flex items-center gap-2 text-sm font-medium motion-safe:animate-[fade-in_0.5s_ease-out] ${
        christmas ? "text-red-500" : "text-amber-500"
      }`}
    >
      <Icon className="size-4" />
      {christmas
        ? "Merry Christmas and happy holidays from Bamenda!"
        : `Wishing you a happy and successful ${year}!`}
    </p>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import Fireworks from "./Fireworks";
import { MIDNIGHT_EVENT } from "./SeasonalBadge";
import Snow from "./Snow";
import { useEffectsActive, useSeason } from "./useSeason";

// Page-wide seasonal effects: snow at Christmas, fireworks for the New Year,
// and a 🎄 in the tab title during Christmas.
export default function SeasonalEffects() {
  const season = useSeason();
  const active = useEffectsActive();

  // Each time `show` changes, a new fireworks show starts (on load, and again at midnight).
  const [show, setShow] = useState(1);
  const [finishedShow, setFinishedShow] = useState(0);
  const handleDone = useCallback(() => setFinishedShow(show), [show]);

  useEffect(() => {
    const replay = () => setShow((n) => n + 1);
    window.addEventListener(MIDNIGHT_EVENT, replay);
    return () => window.removeEventListener(MIDNIGHT_EVENT, replay);
  }, []);

  useEffect(() => {
    if (season !== "christmas") return;
    const original = document.title;
    document.title = `🎄 ${original}`;
    return () => {
      document.title = original;
    };
  }, [season]);

  if (!active) return null;
  if (season === "christmas") return <Snow />;
  if (season === "newyear" && finishedShow !== show) {
    return <Fireworks key={show} onDone={handleDone} />;
  }
  return null;
}

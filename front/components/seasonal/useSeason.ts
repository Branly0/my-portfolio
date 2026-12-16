"use client";

import { useSyncExternalStore } from "react";
import { now, seasonFor, type Season } from "@/lib/season";

const noSubscribe = () => () => {};

/**
 * The active seasonal theme, or null. Always null during server rendering, so the
 * cached page never bakes in a season; the browser decides from the visitor's date.
 */
export function useSeason(): Season | null {
  return useSyncExternalStore(
    noSubscribe,
    () => seasonFor(now()),
    () => null,
  );
}

// ---------------------------------------------------------------- effects on/off

const STORAGE_KEY = "seasonal-effects";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const listeners = new Set<() => void>();
let choiceThisVisit: boolean | null = null; // used when localStorage is blocked

function subscribe(listener: () => void) {
  listeners.add(listener);
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    mq.removeEventListener("change", listener);
    window.removeEventListener("storage", listener);
  };
}

function prefersReducedMotion() {
  return window.matchMedia(REDUCED_MOTION).matches;
}

function userWantsEffects() {
  if (choiceThisVisit !== null) return choiceThisVisit;
  try {
    return localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

export function setEffectsEnabled(on: boolean) {
  choiceThisVisit = on;
  try {
    localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
  } catch {
    // Storage blocked: the choice still applies until the page is reloaded.
  }
  listeners.forEach((l) => l());
}

/** The visitor's own choice from the toggle (default on). */
export function useEffectsPreference(): boolean {
  return useSyncExternalStore(subscribe, userWantsEffects, () => false);
}

/** True when their device asks for reduced motion: animations stay off regardless. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, prefersReducedMotion, () => true);
}

/** Whether snow / fireworks should run right now. */
export function useEffectsActive(): boolean {
  const wanted = useEffectsPreference();
  const reduced = useReducedMotion();
  return wanted && !reduced;
}

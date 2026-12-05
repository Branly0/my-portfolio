"use client";

import { Moon, Sun } from "lucide-react";

// The theme lives as a class on <html> (set before paint by the script in app/layout.tsx).
// Both icons are rendered and CSS picks which one shows, so there is no hydration mismatch.
export default function ThemeToggle({ className = "" }: { className?: string }) {
  function toggle() {
    const isLight = document.documentElement.classList.toggle("light");
    try {
      localStorage.setItem("theme", isLight ? "light" : "dark");
    } catch {
      // Storage blocked (private mode): the theme still switches for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      className={`flex size-9 items-center justify-center rounded-full border border-neutral-700 text-neutral-300 transition hover:bg-neutral-800 hover:text-neutral-50 ${className}`}
    >
      <Sun className="size-4 [.light_&]:hidden" />
      <Moon className="hidden size-4 [.light_&]:block" />
    </button>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Download } from "lucide-react";
import { site } from "@/data/site";

// One "Download CV" button that opens a small menu to pick the language.
export default function CvDownload({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close when clicking outside or pressing Escape.
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (site.cv.length === 0) return null;

  return (
    <div ref={ref} className={`relative inline-block ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition active:scale-95 ${
          open
            ? "border-neutral-500 bg-neutral-800 text-neutral-50"
            : "border-neutral-700 text-neutral-200 hover:bg-neutral-800"
        }`}
      >
        <Download className="size-4" />
        Download CV
        <ChevronDown className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        role="menu"
        className={`absolute left-0 top-full z-20 mt-2 min-w-full origin-top-left overflow-hidden rounded-xl border border-neutral-700 bg-neutral-900 p-1 shadow-xl shadow-black/20 transition duration-150 ${
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"
        }`}
      >
        {site.cv.map((cv) => (
          <a
            key={cv.href}
            role="menuitem"
            href={cv.href}
            download={cv.file}
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            className="flex items-center justify-between gap-6 rounded-lg px-3 py-2 text-sm text-neutral-200 transition hover:bg-neutral-800 hover:text-neutral-50"
          >
            {cv.label}
            <span className="text-xs text-neutral-500">PDF</span>
          </a>
        ))}
      </div>
    </div>
  );
}

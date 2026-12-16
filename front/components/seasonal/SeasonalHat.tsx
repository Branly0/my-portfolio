"use client";

import { useSeason } from "./useSeason";

// Sits on the 128px profile photo. Positions were tuned against the photo itself:
// if you change the photo or its size, adjust `left`, `top`, `width` and the rotation.
export default function SeasonalHat() {
  const season = useSeason();
  if (season === "christmas") return <SantaHat />;
  if (season === "newyear") return <PartyHat />;
  return null;
}

const hatClass =
  "pointer-events-none absolute drop-shadow-[0_3px_4px_rgba(0,0,0,0.35)] motion-safe:animate-[hat-drop_0.6s_ease-out]";

function SantaHat() {
  return (
    <svg
      viewBox="0 0 120 100"
      aria-hidden
      className={hatClass}
      style={{ width: 80, left: 27, top: -40, rotate: "-10deg" }}
    >
      <path
        d="M18 84 C 22 52, 40 20, 70 15 C 92 12, 107 27, 108 47 L 99 49 C 96 38, 89 31, 81 33 C 87 50, 93 66, 98 84 Z"
        fill="#dc2626"
      />
      <path d="M81 33 C 87 50, 93 66, 98 84 L 82 84 C 80 64, 77 47, 70 36 Z" fill="#991b1b" opacity="0.55" />
      <path
        d="M30 70 C 36 48, 50 28, 66 22"
        stroke="#f87171"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      <rect x="8" y="75" width="102" height="21" rx="10.5" fill="#f8fafc" />
      <rect x="8" y="87" width="102" height="9" rx="4.5" fill="#e2e8f0" />
      <circle cx="106" cy="51" r="11.5" fill="#f8fafc" />
      <circle cx="109" cy="55" r="6" fill="#e2e8f0" />
    </svg>
  );
}

function PartyHat() {
  return (
    <svg
      viewBox="0 0 100 112"
      aria-hidden
      className={hatClass}
      style={{ width: 62, left: 37, top: -37, rotate: "14deg" }}
    >
      <defs>
        <clipPath id="party-hat-cone">
          <path d="M50 12 L 84 94 L 16 94 Z" />
        </clipPath>
        <linearGradient id="party-hat-fill" x1="0" x2="1">
          <stop offset="0" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#6d28d9" />
        </linearGradient>
      </defs>
      <path d="M50 12 L 84 94 L 16 94 Z" fill="url(#party-hat-fill)" />
      <g clipPath="url(#party-hat-cone)" fill="#facc15">
        <path d="M0 40 L 100 10 L 100 22 L 0 52 Z" />
        <path d="M0 66 L 100 36 L 100 48 L 0 78 Z" />
        <path d="M0 92 L 100 62 L 100 74 L 0 104 Z" />
      </g>
      <g clipPath="url(#party-hat-cone)" fill="#f472b6">
        <circle cx="46" cy="40" r="2.6" />
        <circle cx="58" cy="64" r="2.6" />
        <circle cx="36" cy="70" r="2.6" />
        <circle cx="66" cy="84" r="2.6" />
      </g>
      <path
        d="M14 94 L 20 88 L 26 94 L 32 88 L 38 94 L 44 88 L 50 94 L 56 88 L 62 94 L 68 88 L 74 94 L 80 88 L 86 94 L 86 100 L 14 100 Z"
        fill="#fde047"
      />
      <circle cx="50" cy="10" r="8" fill="#facc15" />
      <g stroke="#fde047" strokeWidth="2.4" strokeLinecap="round">
        <line x1="50" y1="0" x2="50" y2="4" />
        <line x1="41" y1="3" x2="44" y2="6" />
        <line x1="59" y1="3" x2="56" y2="6" />
      </g>
    </svg>
  );
}

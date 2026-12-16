// Seasonal artwork shared by the site (components/seasonal) and the link preview image
// (app/opengraph-image.tsx). Plain SVG strings, so they work in both places.

/** Size of the profile photo the hat positions were tuned against. */
export const PHOTO_SIZE = 128;

export type Hat = {
  svg: string;
  /** Position relative to a PHOTO_SIZE photo, in px. Scale them for other sizes. */
  width: number;
  left: number;
  top: number;
  rotate: number;
};

export const SANTA_HAT: Hat = {
  width: 80,
  left: 27,
  top: -40,
  rotate: -10,
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 100">
  <path d="M18 84 C 22 52, 40 20, 70 15 C 92 12, 107 27, 108 47 L 99 49 C 96 38, 89 31, 81 33 C 87 50, 93 66, 98 84 Z" fill="#dc2626"/>
  <path d="M81 33 C 87 50, 93 66, 98 84 L 82 84 C 80 64, 77 47, 70 36 Z" fill="#991b1b" opacity="0.55"/>
  <path d="M30 70 C 36 48, 50 28, 66 22" stroke="#f87171" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.6"/>
  <rect x="8" y="75" width="102" height="21" rx="10.5" fill="#f8fafc"/>
  <rect x="8" y="87" width="102" height="9" rx="4.5" fill="#e2e8f0"/>
  <circle cx="106" cy="51" r="11.5" fill="#f8fafc"/>
  <circle cx="109" cy="55" r="6" fill="#e2e8f0"/>
</svg>`,
};

export const PARTY_HAT: Hat = {
  width: 62,
  left: 37,
  top: -37,
  rotate: 14,
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 112">
  <defs>
    <clipPath id="cone"><path d="M50 12 L 84 94 L 16 94 Z"/></clipPath>
    <linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#6d28d9"/></linearGradient>
  </defs>
  <path d="M50 12 L 84 94 L 16 94 Z" fill="url(#g)"/>
  <g clip-path="url(#cone)" fill="#facc15">
    <path d="M0 40 L 100 10 L 100 22 L 0 52 Z"/>
    <path d="M0 66 L 100 36 L 100 48 L 0 78 Z"/>
    <path d="M0 92 L 100 62 L 100 74 L 0 104 Z"/>
  </g>
  <g clip-path="url(#cone)" fill="#f472b6">
    <circle cx="46" cy="40" r="2.6"/><circle cx="58" cy="64" r="2.6"/><circle cx="36" cy="70" r="2.6"/><circle cx="66" cy="84" r="2.6"/>
  </g>
  <path d="M14 94 L 20 88 L 26 94 L 32 88 L 38 94 L 44 88 L 50 94 L 56 88 L 62 94 L 68 88 L 74 94 L 80 88 L 86 94 L 86 100 L 14 100 Z" fill="#fde047"/>
  <circle cx="50" cy="10" r="8" fill="#facc15"/>
  <g stroke="#fde047" stroke-width="2.4" stroke-linecap="round">
    <line x1="50" y1="0" x2="50" y2="4"/><line x1="41" y1="3" x2="44" y2="6"/><line x1="59" y1="3" x2="56" y2="6"/>
  </g>
</svg>`,
};

export function svgDataUri(svg: string): string {
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

// ---------------------------------------------------------------- link preview decorations

// Small seeded random generator, so the preview image looks the same every time it's built.
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const LIGHT_COLORS = ["#ef4444", "#facc15", "#22c55e", "#3b82f6"];

/** Snow and a string of lights for the Christmas link preview (full-size overlay). */
export function christmasOverlay(w: number, h: number): string {
  const rand = seeded(7);
  const flakes = Array.from({ length: 90 }, () => {
    const r = 1.5 + rand() ** 2 * 4.5;
    return `<circle cx="${(rand() * w).toFixed(1)}" cy="${(rand() * h).toFixed(1)}" r="${r.toFixed(1)}" fill="#fff" opacity="${(0.25 + rand() * 0.55).toFixed(2)}"/>`;
  }).join("");

  const bulbs = 15;
  const step = w / bulbs;
  const wire = Array.from({ length: bulbs }, (_, i) => `Q ${(i + 0.5) * step} 52 ${(i + 1) * step} 10`).join(" ");
  const lights = Array.from({ length: bulbs }, (_, i) => {
    const x = (i + 0.5) * step;
    const c = LIGHT_COLORS[i % LIGHT_COLORS.length];
    return `<rect x="${x - 5}" y="30" width="10" height="7" rx="2" fill="#737373"/>
      <ellipse cx="${x}" cy="50" rx="15" ry="19" fill="${c}" opacity="0.25"/>
      <ellipse cx="${x}" cy="50" rx="8" ry="12" fill="${c}"/>`;
  }).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    ${flakes}
    <path d="M 0 10 ${wire}" fill="none" stroke="#525252" stroke-width="3"/>
    ${lights}
  </svg>`;
}

/** A few firework bursts and sparkles for the New Year link preview (full-size overlay). */
export function newYearOverlay(w: number, h: number): string {
  const rand = seeded(11);
  const bursts = [
    { x: w - 150, y: 130, r: 95, c: "#facc15" },
    { x: w - 330, y: 70, r: 55, c: "#f472b6" },
    { x: w - 90, y: h - 120, r: 65, c: "#22d3ee" },
    { x: 120, y: 80, r: 50, c: "#a78bfa" },
  ]
    .map(({ x, y, r, c }) => {
      const rays = 22;
      return Array.from({ length: rays }, (_, i) => {
        const a = (i / rays) * Math.PI * 2;
        const inner = r * 0.35;
        const outer = r * (0.8 + rand() * 0.2);
        return `<line x1="${(x + Math.cos(a) * inner).toFixed(1)}" y1="${(y + Math.sin(a) * inner).toFixed(1)}" x2="${(x + Math.cos(a) * outer).toFixed(1)}" y2="${(y + Math.sin(a) * outer).toFixed(1)}" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="${(x + Math.cos(a) * (outer + 8)).toFixed(1)}" cy="${(y + Math.sin(a) * (outer + 8)).toFixed(1)}" r="2.5" fill="${c}"/>`;
      }).join("");
    })
    .join("");
  const sparkles = Array.from({ length: 45 }, () => {
    const c = rand() < 0.6 ? "#facc15" : "#ffffff";
    return `<circle cx="${(rand() * w).toFixed(1)}" cy="${(rand() * h).toFixed(1)}" r="${(1.5 + rand() * 2.5).toFixed(1)}" fill="${c}" opacity="${(0.3 + rand() * 0.5).toFixed(2)}"/>`;
  }).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    ${sparkles}
    <g opacity="0.85">${bursts}</g>
  </svg>`;
}

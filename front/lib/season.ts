// Seasonal themes, every year, based on the visitor's own local date:
//   Christmas: Dec 1 – Dec 26
//   New Year:  Dec 27 – Jan 15
//
// Preview any date by adding ?date=... to the URL, e.g.
//   /?date=2026-12-20             (Christmas)
//   /?date=2026-12-31T23:59:50    (10 seconds before the New Year countdown ends)
//   /?date=2027-01-05             (Happy New Year)
//   /?date=2026-06-01             (no theme)

export type Season = "christmas" | "newyear";

let offsetMs: number | null = null;

// Difference between the real clock and the ?date= preview (0 when there is none).
function offset(): number {
  if (offsetMs !== null) return offsetMs;
  offsetMs = 0;
  if (typeof window !== "undefined") {
    const preview = new URLSearchParams(window.location.search).get("date");
    if (preview) {
      const t = new Date(preview).getTime();
      if (!Number.isNaN(t)) offsetMs = t - Date.now();
    }
  }
  return offsetMs;
}

/** The current time, shifted by the ?date= preview if there is one. */
export function now(): Date {
  return new Date(Date.now() + offset());
}

export function seasonFor(d: Date): Season | null {
  const month = d.getMonth(); // 0 = January, 11 = December
  const day = d.getDate();
  if (month === 11 && day <= 26) return "christmas";
  if (month === 11 || (month === 0 && day <= 15)) return "newyear";
  return null;
}

/** The year being celebrated: next year in December, this year in January. */
export function newYearFor(d: Date): number {
  return d.getMonth() === 11 ? d.getFullYear() + 1 : d.getFullYear();
}

/** Local midnight on January 1st of the year being celebrated. */
export function newYearMidnight(d: Date): number {
  return new Date(newYearFor(d), 0, 1).getTime();
}

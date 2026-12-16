import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { newYearFor, seasonFor, type Season } from "@/lib/season";
import {
  christmasOverlay,
  newYearOverlay,
  PARTY_HAT,
  PHOTO_SIZE,
  SANTA_HAT,
  svgDataUri,
} from "@/lib/seasonalArt";

// The Open Graph image: the preview shown when the site's link is shared
// (LinkedIn, WhatsApp, X, Slack…). It follows the seasonal themes: Santa hat, snow and
// lights at Christmas, party hat and fireworks for the New Year, plain the rest of the year.
export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const highlights = ["Python", "FastAPI", "AI Agents", "Next.js"];
const PHOTO = 300;

// Read once when the module loads. A literal path (as in the Next.js docs) so the photo is
// bundled with the server function that refreshes this image.
const photo = await readFile(join(process.cwd(), "public/images/me.jpg"));
const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

// Cached for about an hour, so the image switches theme by itself without a redeploy.
// Uses Cameroon's date (Vercel's servers run on UTC). SEASON_DATE=2026-12-30 previews a date.
async function currentSeason(): Promise<{ season: Season | null; year: number }> {
  "use cache";
  cacheLife("hours");
  const d = process.env.SEASON_DATE
    ? new Date(process.env.SEASON_DATE)
    : new Date(new Date().toLocaleString("en-US", { timeZone: "Africa/Douala" }));
  return { season: seasonFor(d), year: newYearFor(d) };
}

export default async function OpengraphImage() {
  const { season, year } = await currentSeason();
  const hat = season === "christmas" ? SANTA_HAT : season === "newyear" ? PARTY_HAT : null;
  const overlay =
    season === "christmas"
      ? christmasOverlay(size.width, size.height)
      : season === "newyear"
        ? newYearOverlay(size.width, size.height)
        : null;
  const scale = PHOTO / PHOTO_SIZE;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 88px",
          background: "linear-gradient(135deg, #0a0a0a 0%, #171717 100%)",
          color: "#f5f5f5",
        }}
      >
        {overlay && (
          <img
            src={svgDataUri(overlay)}
            width={size.width}
            height={size.height}
            alt=""
            style={{ position: "absolute", left: 0, top: 0 }}
          />
        )}

        <div style={{ display: "flex", position: "relative", width: PHOTO, height: PHOTO }}>
          <img
            src={photoSrc}
            width={PHOTO}
            height={PHOTO}
            alt=""
            style={{ borderRadius: 9999, border: "6px solid #404040", objectFit: "cover" }}
          />
          {hat && (
            <img
              src={svgDataUri(hat.svg)}
              width={hat.width * scale}
              alt=""
              style={{
                position: "absolute",
                left: hat.left * scale,
                top: hat.top * scale,
                transform: `rotate(${hat.rotate}deg)`,
              }}
            />
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          {season && (
            <div style={{ display: "flex", marginBottom: 22 }}>
              <div
                style={{
                  fontSize: 26,
                  fontWeight: 700,
                  padding: "8px 22px",
                  borderRadius: 9999,
                  color: season === "christmas" ? "#f87171" : "#fbbf24",
                  background: season === "christmas" ? "rgba(239,68,68,0.14)" : "rgba(245,158,11,0.14)",
                  border: `2px solid ${season === "christmas" ? "rgba(239,68,68,0.4)" : "rgba(245,158,11,0.4)"}`,
                }}
              >
                {season === "christmas" ? "Merry Christmas!" : `Happy New Year ${year}!`}
              </div>
            </div>
          )}
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>{site.name}</div>
          <div style={{ fontSize: 38, color: "#60a5fa", marginTop: 14 }}>{site.role}</div>
          <div style={{ fontSize: 26, color: "#a3a3a3", marginTop: 22, lineHeight: 1.35 }}>
            {`${site.location.city}, ${site.location.country}`}
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 34 }}>
            {highlights.map((h) => (
              <div
                key={h}
                style={{
                  fontSize: 24,
                  padding: "8px 20px",
                  borderRadius: 9999,
                  background: "#262626",
                  color: "#e5e5e5",
                }}
              >
                {h}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}

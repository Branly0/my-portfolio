import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// The preview image shown when the site is shared (LinkedIn, WhatsApp, X, Slack…).
// Generated once at build time.
export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const highlights = ["Python", "FastAPI", "AI Agents", "Next.js"];

// Read once when the module loads (at build time), as in the Next.js docs example.
const photo = await readFile(join(process.cwd(), "public", site.photo));
const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

export default async function OpengraphImage() {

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
        <img
          src={photoSrc}
          width={300}
          height={300}
          alt=""
          style={{ borderRadius: 9999, border: "6px solid #404040", objectFit: "cover" }}
        />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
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

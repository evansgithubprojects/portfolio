import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/data/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const headshot = await readFile(join(process.cwd(), "public/headshot.jpg"));
const headshotSrc = `data:image/jpeg;base64,${headshot.toString("base64")}`;

// A few fixed stars to echo the site's hero.
const stars = [
  [80, 70, 3], [210, 150, 2], [330, 60, 2], [520, 110, 3], [640, 40, 2],
  [760, 520, 2], [140, 540, 3], [420, 580, 2], [1100, 60, 2], [1150, 560, 3],
  [600, 470, 2], [60, 330, 2],
] as const;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 110px",
          background:
            "radial-gradient(circle at 78% 50%, rgba(42,157,143,0.28), #0e1a2b 55%)",
          color: "#e9fbfb",
          fontFamily: "sans-serif",
        }}
      >
        {stars.map(([x, y, r], i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: r,
              height: r,
              borderRadius: r,
              background: "#cfe3ff",
              opacity: 0.6,
            }}
          />
        ))}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 700 }}>
          <div style={{ fontSize: 80, fontWeight: 700, letterSpacing: -2 }}>
            {site.name}
          </div>
          <div style={{ fontSize: 34, color: "#8b9bb0", marginTop: 20 }}>
            {site.tagline}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 44,
              padding: "14px 28px",
              borderRadius: 999,
              background: "#5fd4c4",
              color: "#0e1a2b",
              fontSize: 26,
              fontWeight: 700,
              alignSelf: "flex-start",
            }}
          >
            Book a free intro call
          </div>
        </div>
        <img
          src={headshotSrc}
          alt=""
          width={300}
          height={300}
          style={{
            borderRadius: 300,
            border: "6px solid rgba(95,212,196,0.45)",
            boxShadow: "0 0 80px rgba(42,157,143,0.6)",
          }}
        />
      </div>
    ),
    size,
  );
}

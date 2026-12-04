// ─────────────────────────────────────────────────────────────
//  Shared renderer for the social share card. Used by both
//  app/opengraph-image.tsx and app/twitter-image.tsx so the two
//  never drift apart.
//
//  Rendered by Satori (next/og), which is NOT a browser:
//  flexbox only (no grid), and fonts must be ttf/otf/woff with
//  a 500KB budget — hence the subsets in assets/.
// ─────────────────────────────────────────────────────────────

import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ogHighlights, profile } from "@/data/portfolio";

// Read once at module scope: the fonts don't depend on the request.
const [monoBold, monoRegular] = await Promise.all([
  readFile(join(process.cwd(), "assets/JetBrainsMono-Bold.subset.ttf")),
  readFile(join(process.cwd(), "assets/JetBrainsMono-Regular.subset.ttf")),
]);

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";
export const ogAlt = `${profile.name} — ${profile.role}. ${profile.tagline}`;

// Mirrors the custom properties in app/globals.css.
const c = {
  bg: "#07090d",
  border: "#1c2330",
  text: "#e6edf3",
  muted: "#8b96a5",
  accent: "#3ef2a4",
  accentDim: "rgba(62, 242, 164, 0.12)",
  accentEdge: "rgba(62, 242, 164, 0.28)",
};

const GRID = 48;
const GLOW = { x: 980, y: 40 };

export function renderOgImage() {
  const cols = Math.floor(ogSize.width / GRID);
  const rows = Math.floor(ogSize.height / GRID);

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          background: c.bg,
          fontFamily: "JetBrains Mono",
          overflow: "hidden",
        }}
      >
        {/* Grid — drawn as explicit 1px divs; Satori has no repeating-linear-gradient. */}
        {Array.from({ length: cols }, (_, i) => (
          <div
            key={`v${i}`}
            style={{
              position: "absolute",
              top: 0,
              left: (i + 1) * GRID,
              width: 1,
              height: ogSize.height,
              background: c.border,
            }}
          />
        ))}
        {Array.from({ length: rows }, (_, i) => (
          <div
            key={`h${i}`}
            style={{
              position: "absolute",
              left: 0,
              top: (i + 1) * GRID,
              width: ogSize.width,
              height: 1,
              background: c.border,
            }}
          />
        ))}

        {/* Accent glow, top-right — the same gesture as the site's body
            background. Built from stacked translucent circles: Satori renders
            radial-gradient unreliably (a transparent dark end stop comes out
            as a grey smudge), but alpha-compositing circles is exact. */}
        {Array.from({ length: 14 }, (_, i) => {
          const r = 520 - i * 28;
          return (
            <div
              key={`glow${i}`}
              style={{
                position: "absolute",
                left: GLOW.x - r,
                top: GLOW.y - r,
                width: r * 2,
                height: r * 2,
                borderRadius: r,
                background: "rgba(62, 242, 164, 0.014)",
              }}
            />
          );
        })}

        {/* Terminal chrome */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "26px 34px",
            borderBottom: `1px solid ${c.border}`,
          }}
        >
          <div style={{ width: 13, height: 13, borderRadius: 7, background: "#ff5f57" }} />
          <div style={{ width: 13, height: 13, borderRadius: 7, background: "#febc2e" }} />
          <div style={{ width: 13, height: 13, borderRadius: 7, background: "#28c840" }} />
          <div style={{ marginLeft: 18, fontSize: 19, color: c.muted }}>
            {`~/${profile.handle} — zsh`}
          </div>
        </div>

        {/* Body */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            flexGrow: 1,
            justifyContent: "center",
            padding: "0 72px",
          }}
        >
          <div style={{ display: "flex", fontSize: 24, color: c.muted, marginBottom: 16 }}>
            <span style={{ color: c.accent, marginRight: 12 }}>$</span>
            whoami
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 700,
              color: c.text,
              letterSpacing: -2,
            }}
          >
            {profile.name}
          </div>

          <div style={{ display: "flex", fontSize: 34, color: c.accent, marginTop: 10 }}>
            {profile.role}
            <span style={{ marginLeft: 6 }}>█</span>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 23,
              color: c.muted,
              lineHeight: 1.5,
              marginTop: 26,
              maxWidth: 880,
            }}
          >
            {profile.tagline}
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 34 }}>
            {ogHighlights.map((tag) => (
              <div
                key={tag}
                style={{
                  display: "flex",
                  fontSize: 19,
                  color: c.accent,
                  background: c.accentDim,
                  border: `1px solid ${c.accentEdge}`,
                  borderRadius: 999,
                  padding: "7px 18px",
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "24px 72px",
            borderTop: `1px solid ${c.border}`,
            fontSize: 20,
            color: c.muted,
          }}
        >
          <div style={{ display: "flex" }}>
            <span style={{ color: c.accent }}>~/</span>
            {profile.handle}
          </div>
          <div style={{ display: "flex" }}>{profile.location}</div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "JetBrains Mono", data: monoRegular, style: "normal", weight: 400 },
        { name: "JetBrains Mono", data: monoBold, style: "normal", weight: 700 },
      ],
    },
  );
}

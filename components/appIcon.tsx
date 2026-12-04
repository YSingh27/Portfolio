// ─────────────────────────────────────────────────────────────
//  Shared renderer for app/icon.tsx and app/apple-icon.tsx.
//
//  Inverted on purpose: a solid accent tile with a dark glyph
//  stays legible at 16px in both light and dark browser chrome,
//  where a thin accent glyph on a near-black tile would not.
//  Same inversion as `::selection` in app/globals.css.
// ─────────────────────────────────────────────────────────────

import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/data/portfolio";

const monoBold = await readFile(
  join(process.cwd(), "assets/JetBrainsMono-Bold.subset.ttf"),
);

export const iconContentType = "image/png";

const BG = "#3ef2a4";
const FG = "#07090d";

const initial = profile.name.charAt(0).toUpperCase();

export function renderAppIcon(px: number) {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: BG,
          fontFamily: "JetBrains Mono",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: px * 0.5,
            fontWeight: 700,
            color: FG,
            lineHeight: 1,
          }}
        >
          {initial}
        </div>
        {/* Terminal caret */}
        <div
          style={{
            width: px * 0.44,
            height: Math.max(2, Math.round(px * 0.08)),
            marginTop: Math.max(2, Math.round(px * 0.1)),
            background: FG,
          }}
        />
      </div>
    ),
    {
      width: px,
      height: px,
      fonts: [{ name: "JetBrains Mono", data: monoBold, style: "normal", weight: 700 }],
    },
  );
}

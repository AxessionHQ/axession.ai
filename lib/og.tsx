import { readFileSync } from "fs";
import { join } from "path";
import { ImageResponse } from "next/server";
import { SITE_NAME, TAGLINE } from "@/content/site";

/**
 * Social share images (Open Graph and X), 1200×630, rendered at build time. Each route's opengraph-image.tsx and
 * twitter-image.tsx call `renderOgImage` with its own eyebrow and headline, so a shared link shows what the page is
 * about. Colours are literal (ImageResponse can't read CSS variables); keep them in step with styles/index.css.
 */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const COLORS = {
  canvas: "#0e0a06", // rc-cream (dark canvas)
  rule: "#33261a", // rc-rule
  gold: "#ffa259", // rc-gold
  amber: "#ff7a1a", // rc-amber
  ink: "#f3ead9", // rc-ink
  muted: "#9c8b73", // rc-muted
};

function logoDataUri() {
  const svg = readFileSync(join(process.cwd(), "public/images/logo/logo-amber.svg"));
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}

export function renderOgImage({ eyebrow, headline, footer = TAGLINE }: { eyebrow: string; headline: string; footer?: string }) {
  const logo = logoDataUri();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: COLORS.canvas,
          backgroundImage: `linear-gradient(${COLORS.rule} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.rule} 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          borderBottom: `12px solid ${COLORS.amber}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={64} height={64} alt="" />
          <div style={{ fontSize: 40, color: COLORS.ink, letterSpacing: 2 }}>{SITE_NAME.toUpperCase()}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 26, color: COLORS.gold, letterSpacing: 4, textTransform: "uppercase" }}>{eyebrow}</div>
          <div style={{ fontSize: headline.length > 48 ? 58 : 72, lineHeight: 1.08, color: COLORS.ink, maxWidth: 1040 }}>
            {headline}
          </div>
        </div>
        <div style={{ fontSize: 26, color: COLORS.muted }}>{footer}</div>
      </div>
    ),
    OG_SIZE
  );
}

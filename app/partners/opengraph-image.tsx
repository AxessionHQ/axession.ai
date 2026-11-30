import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { hero } from "@/content/partners";

// Share image for this page (lib/og.tsx). opengraph-image.tsx and twitter-image.tsx are identical on purpose.
export const alt = "Axession for robotics teams: skilled people, real sites, real work ready for your robots";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({ eyebrow: hero.eyebrow, headline: hero.headline, footer: "Demonstrate · Simulate · Evaluate · Operate" /* was "Capture · Simulate · Train · Supervise" (replaced 2026-11-30) */ });
}

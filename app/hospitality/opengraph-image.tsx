import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { hero } from "@/content/hospitality";

// Share image for this page (lib/og.tsx). opengraph-image.tsx and twitter-image.tsx are identical on purpose.
export const alt = "Axession: trained hospitality professionals, teaching machines real work";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({ eyebrow: "Hospitality", headline: hero.headline });
}

import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { hero } from "@/content/warehouses";

// Share image for this page (lib/og.tsx). opengraph-image.tsx and twitter-image.tsx are identical on purpose.
export const alt = "Axession: warehouse and logistics work, ready to teach machines";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({ eyebrow: "Warehouses & logistics", headline: hero.headline });
}

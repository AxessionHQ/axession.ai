import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { hero } from "@/content/operators";

// Share image for this page (lib/og.tsx). opengraph-image.tsx and twitter-image.tsx are identical on purpose.
export const alt = "Axession: join the Proving Ground and teach robots real work, from Manila";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({ eyebrow: hero.eyebrow, headline: hero.headline, footer: "Demonstrators · Students · Operations lead" });
}

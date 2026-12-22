import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { blogIndex } from "@/content/blog-page";

// Share image for /blog (lib/og.tsx). opengraph-image.tsx and twitter-image.tsx are identical on purpose.
export const alt = "Axession blog: notes from the floor";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({ eyebrow: blogIndex.eyebrow, headline: blogIndex.heading });
}

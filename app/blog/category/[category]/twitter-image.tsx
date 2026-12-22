import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { getCategory } from "@/content/blog-page";

// Share image per blog category (lib/og.tsx). opengraph-image.tsx and twitter-image.tsx are identical on purpose.
export const alt = "Axession blog category";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image({ params }: { params: { category: string } }) {
  return renderOgImage({ eyebrow: "Blog", headline: getCategory(params.category)?.name ?? "Notes from the floor" });
}

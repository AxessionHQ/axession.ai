import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { getPost, getPosts } from "@/lib/blog";

// Share image per post, from its title (lib/og.tsx). opengraph-image.tsx and twitter-image.tsx are identical on purpose.
export const alt = "Axession blog post";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export default function Image({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  return renderOgImage({ eyebrow: "Blog", headline: post?.title ?? "Notes from the floor" });
}

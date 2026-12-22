import Link from "next/link";
import type { BlogPost } from "@/lib/blog";
import PostCover from "./PostCover";
import PostMeta from "./PostMeta";

/**
 * A post on a list page. The title link is stretched over the whole card (after:absolute), so the card is one tap
 * target and screen readers hear the title once. `featured` is the wide card for the newest post.
 */
export default function PostCard({
  post,
  featured = false,
  headingLevel = 2,
}: {
  post: BlogPost;
  featured?: boolean;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article
      className={
        featured
          ? "group relative grid gap-6 rounded-md border border-rc-rule bg-rc-card p-4 transition-colors duration-300 hover:border-rc-amber/60 md:grid-cols-2 md:gap-10 md:p-6"
          : "group relative flex h-full flex-col rounded-md border border-rc-rule bg-rc-card p-4 transition-colors duration-300 hover:border-rc-amber/60"
      }
    >
      <PostCover
        post={post}
        priority={featured}
        sizes={
          featured ? "(min-width: 768px) 560px, 100vw" : "(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
        }
      />
      <div className={featured ? "flex flex-col justify-center md:pr-4" : "flex flex-1 flex-col px-1 pb-1 pt-5"}>
        <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-rc-gold">
          {post.category.name}
        </p>
        <Heading
          className={
            featured
              ? "mb-4 font-math text-[28px] font-normal leading-tight text-rc-ink md:text-[36px]"
              : "mb-3 font-math text-[22px] font-normal leading-snug text-rc-ink"
          }
        >
          <Link
            href={`/blog/${post.slug}`}
            className="after:absolute after:inset-0 after:rounded-md after:content-[''] group-hover:text-rc-gold"
          >
            {post.title}
          </Link>
        </Heading>
        <p
          className={
            featured
              ? "mb-6 text-[17px] leading-relaxed text-rc-body"
              : "mb-5 line-clamp-3 flex-1 text-[15px] leading-relaxed text-rc-body"
          }
        >
          {post.description}
        </p>
        <PostMeta post={post} />
      </div>
    </article>
  );
}

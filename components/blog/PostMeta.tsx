import { formatPostDate, type BlogPost } from "@/lib/blog";

/** Date and reading time, in the mono caption style. */
export default function PostMeta({ post, className = "" }: { post: BlogPost; className?: string }) {
  return (
    <p className={`font-mono text-xs uppercase tracking-[0.12em] text-rc-muted ${className}`}>
      <time dateTime={post.published}>{formatPostDate(post.published)}</time>
      <span aria-hidden="true"> · </span>
      {post.readingMinutes} min read
      {post.draft && (
        <span className="ml-2 rounded-sm border border-rc-amber-text px-1.5 py-0.5 text-rc-amber-text">Draft</span>
      )}
    </p>
  );
}

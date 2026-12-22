import Image from "next/image";
import Icon, { type IconName } from "@/components/site/Icon";
import type { BlogPost } from "@/lib/blog";
import { cn } from "@/components/site/cn";

/** One icon per category, for the placeholder cover. */
const CATEGORY_ICON: Record<string, IconName> = {
  "capture-and-data": "camera",
  hospitality: "concierge",
  "warehouse-and-logistics": "box",
  "consent-and-privacy": "consent",
  company: "site",
};

/**
 * A post's 16:9 cover. Posts without a cover image get a branded placeholder (grid texture, category icon and name),
 * so cards line up. The placeholder is decorative: the category is also in the card's text.
 */
export default function PostCover({
  post,
  sizes,
  priority = false,
  className,
}: {
  post: BlogPost;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("relative aspect-video overflow-hidden rounded-md border border-rc-rule bg-rc-sand", className)}>
      {post.cover ? (
        <Image
          src={post.cover}
          alt={post.coverAlt ?? ""}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="bg-ledger flex h-full w-full flex-col items-center justify-center gap-3 text-rc-gold"
        >
          <Icon name={CATEGORY_ICON[post.category.slug] ?? "book"} size={36} />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-rc-muted">{post.category.name}</span>
        </div>
      )}
    </div>
  );
}

import Link from "next/link";
import { blogIndex } from "@/content/blog-page";
import type { BlogCategory } from "@/content/blog-page";
import { cn } from "@/components/site/cn";

/**
 * Category links for the list pages: plain links (crawlable, no JavaScript), the current one marked with
 * aria-current. Only categories with posts are listed.
 */
export default function CategoryNav({
  categories,
  total,
  current,
}: {
  categories: { category: BlogCategory; count: number }[];
  total: number;
  /** Slug of the category being shown; undefined on /blog. */
  current?: string;
}) {
  const items = [{ href: "/blog", label: blogIndex.allLabel, count: total, active: !current }].concat(
    categories.map(({ category, count }) => ({
      href: `/blog/category/${category.slug}`,
      label: category.name,
      count,
      active: current === category.slug,
    })),
  );
  return (
    <nav aria-label="Blog categories">
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={cn(
                "inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-sm transition-colors duration-300",
                item.active
                  ? "border-rc-ink bg-rc-ink text-rc-cream"
                  : "border-rc-rule bg-rc-card text-rc-body hover:border-rc-amber/60 hover:text-rc-ink",
              )}
            >
              {item.label}
              <span className={cn("font-mono text-xs", item.active ? "text-rc-cream/70" : "text-rc-muted")}>
                {item.count}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

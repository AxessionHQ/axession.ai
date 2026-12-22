import Link from "next/link";
import Container from "@/components/site/Container";
import { getCategoriesWithPosts, getPosts, paginate, type BlogPost } from "@/lib/blog";
import CategoryNav from "./CategoryNav";
import PostCard from "./PostCard";

/**
 * The blog list layout, shared by /blog, /blog/category/<slug> and their numbered pages: a header with the category
 * links, the newest post as a wide card (first page only), then a grid (3 columns on desktop, 2 on tablet, 1 on
 * phones) and, past one page, numbered page links. Light theme (.rc-light) under a 72px dark strip, as on /operators.
 */
export default function BlogListPage({
  eyebrow,
  heading,
  intro,
  posts,
  page,
  basePath,
  currentCategory,
  emptyText,
}: {
  eyebrow: string;
  heading: string;
  intro: string;
  /** Every post in this list, newest first (all pages). */
  posts: BlogPost[];
  page: number;
  /** The list's first-page URL: /blog or /blog/category/<slug>. */
  basePath: string;
  currentCategory?: string;
  emptyText: string;
}) {
  const all = getPosts();
  const { items, totalPages } = paginate(posts, page);
  const [featured, ...rest] = page === 1 ? items : [undefined, ...items];
  const pageHref = (n: number) => (n === 1 ? basePath : `${basePath}/page/${n}`);

  return (
    <>
      {/* The fixed header stays dark: a 72px strip sits under it, then the light page. */}
      <div aria-hidden="true" className="h-[72px] bg-rc-cream" />
      <div className="rc-light">
        <section className="bg-ledger border-b border-rc-rule bg-rc-cream pb-10 pt-14 md:pb-12 md:pt-20">
          <Container>
            <p className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.2em] text-rc-gold">{eyebrow}</p>
            <h1 className="mb-5 font-math text-4xl font-normal leading-[1.1] text-rc-ink md:text-[52px]">
              {heading}
              {page > 1 && <span className="sr-only">, page {page}</span>}
            </h1>
            <p className="mb-8 max-w-[680px] text-lg leading-relaxed text-rc-body">{intro}</p>
            <CategoryNav categories={getCategoriesWithPosts(all)} total={all.length} current={currentCategory} />
          </Container>
        </section>

        <section className="bg-rc-cream py-12 md:py-16">
          <Container>
            {items.length === 0 ? (
              <p className="text-rc-body">{emptyText}</p>
            ) : (
              <>
                {featured && (
                  <div className="mb-10 md:mb-12">
                    <PostCard post={featured} featured />
                  </div>
                )}
                {rest.length > 0 && (
                  <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {rest.map((post) => (
                      <li key={post!.slug}>
                        <PostCard post={post!} />
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}

            {totalPages > 1 && (
              <nav
                aria-label="Pages"
                className="mt-12 flex items-center justify-between gap-4 border-t border-rc-rule pt-6"
              >
                {page > 1 ? (
                  <Link
                    href={pageHref(page - 1)}
                    rel="prev"
                    className="inline-flex min-h-[44px] items-center text-rc-amber-text hover:underline"
                  >
                    ← Newer posts
                  </Link>
                ) : (
                  <span />
                )}
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-rc-muted">
                  Page {page} of {totalPages}
                </span>
                {page < totalPages ? (
                  <Link
                    href={pageHref(page + 1)}
                    rel="next"
                    className="inline-flex min-h-[44px] items-center text-rc-amber-text hover:underline"
                  >
                    Older posts →
                  </Link>
                ) : (
                  <span />
                )}
              </nav>
            )}
          </Container>
        </section>
      </div>
    </>
  );
}

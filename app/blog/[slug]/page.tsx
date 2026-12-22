import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/site/Container";
import Button from "@/components/site/Button";
import JsonLd from "@/components/seo/JsonLd";
import CopyLinkButton from "@/components/blog/CopyLinkButton";
import PostCard from "@/components/blog/PostCard";
import PostCover from "@/components/blog/PostCover";
import {
  formatPostDate,
  getAdjacentPosts,
  getPost,
  getPosts,
  getRelatedPosts,
  postHeadings,
  renderMarkdown,
} from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";
import { blogPostGraph } from "@/lib/schema";
import { SITE_NAME } from "@/content/site";

/**
 * One blog post, prerendered from content/blog/<slug>.md. Only built posts exist; anything else is a 404.
 *
 * Layout: breadcrumb and category, title, standfirst (the description), byline; a wide 16:9 cover with caption; then a
 * 680px reading column with "On this page" beside it on desktop (collapsed above the text on phones, four or more
 * sections only); then category, the contact call to action, older/newer links and related posts.
 * Light theme (.rc-light) under a 72px dark strip, as on /operators.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  return pageMetadata({
    path: `/blog/${post.slug}`,
    title: `${post.title} | ${SITE_NAME}`,
    socialTitle: post.title,
    description: post.description,
    noIndex: post.draft,
    feed: true,
    article: {
      publishedTime: post.published,
      modifiedTime: post.updated,
      authors: [post.author],
      section: post.category.name,
      tags: post.tags,
    },
  });
}

const eyebrowLink = "inline-flex min-h-[44px] items-center hover:text-rc-ink";

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const html = await renderMarkdown(post.body);
  const headings = postHeadings(html);
  const showToc = headings.length >= 4;
  const wasUpdated = post.updated !== post.published;
  const { older, newer } = getAdjacentPosts(post.slug);
  const related = getRelatedPosts(post);
  const categoryHref = `/blog/category/${post.category.slug}`;

  const toc = (
    <ol className="space-y-1">
      {headings.map((h) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            className="inline-flex min-h-[44px] items-center text-[15px] leading-snug text-rc-body hover:text-rc-amber-text lg:min-h-0 lg:py-1.5"
          >
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <JsonLd data={blogPostGraph({ post })} />
      {/* The fixed header stays dark: a 72px strip sits under it, then the light page. */}
      <div aria-hidden="true" className="h-[72px] bg-rc-cream" />
      <div className="rc-light">
        <article>
          <header className="bg-rc-cream pb-10 pt-8 md:pb-12 md:pt-12">
            <Container>
              <div className="mx-auto max-w-[984px]">
                <nav
                  aria-label="Breadcrumb"
                  className="mb-6 font-mono text-xs uppercase tracking-[0.14em] text-rc-muted"
                >
                  <ol className="flex flex-wrap items-center gap-x-2">
                    <li>
                      <Link href="/" className={eyebrowLink}>
                        Home
                      </Link>
                    </li>
                    <li aria-hidden="true">/</li>
                    <li>
                      <Link href="/blog" className={eyebrowLink}>
                        Blog
                      </Link>
                    </li>
                    <li aria-hidden="true">/</li>
                    <li>
                      <Link href={categoryHref} className={`${eyebrowLink} text-rc-gold`}>
                        {post.category.name}
                      </Link>
                    </li>
                  </ol>
                </nav>

                {post.draft && (
                  <p className="mb-6 inline-block rounded-sm border border-rc-amber-text px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] text-rc-amber-text">
                    Draft: visible in development only, not built for production
                  </p>
                )}

                <div className="max-w-[820px]">
                  <h1 className="mb-5 font-math text-[36px] font-normal leading-[1.1] text-rc-ink md:text-[52px]">
                    {post.title}
                  </h1>
                  <p className="mb-6 text-xl leading-relaxed text-rc-muted">{post.description}</p>
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-rc-muted">
                    By {post.author}
                    <span aria-hidden="true"> · </span>
                    <time dateTime={post.published}>{formatPostDate(post.published)}</time>
                    {wasUpdated && (
                      <>
                        <span aria-hidden="true"> · </span>
                        Updated <time dateTime={post.updated}>{formatPostDate(post.updated)}</time>
                      </>
                    )}
                    <span aria-hidden="true"> · </span>
                    {post.readingMinutes} min read
                  </p>
                </div>

                <figure className="mt-10">
                  <PostCover post={post} priority sizes="(min-width: 1040px) 984px, 100vw" />
                  {post.coverCaption && (
                    <figcaption className="mt-3 text-sm text-rc-muted">{post.coverCaption}</figcaption>
                  )}
                </figure>
              </div>
            </Container>
          </header>

          <div className="bg-rc-cream pb-16 md:pb-20">
            <Container>
              <div className="mx-auto max-w-[984px] lg:grid lg:grid-cols-[minmax(0,680px)_240px] lg:justify-between lg:gap-12">
                <div className="min-w-0">
                  {showToc && (
                    <details className="mb-10 rounded-md border border-rc-rule bg-rc-card px-5 py-1 lg:hidden">
                      <summary className="flex min-h-[44px] cursor-pointer items-center font-mono text-xs uppercase tracking-[0.2em] text-rc-muted">
                        On this page
                      </summary>
                      <div className="pb-4">{toc}</div>
                    </details>
                  )}

                  {/* Markdown rendered at build time from our own repo; raw HTML in posts is dropped (lib/blog.ts). */}
                  <div className="rc-prose" dangerouslySetInnerHTML={{ __html: html }} />

                  <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-rc-rule pt-6">
                    <p className="text-sm text-rc-muted">
                      Filed under{" "}
                      <Link
                        href={categoryHref}
                        className="inline-flex min-h-[44px] items-center font-medium text-rc-amber-text hover:underline"
                      >
                        {post.category.name}
                      </Link>
                    </p>
                    <div className="lg:hidden">
                      <CopyLinkButton />
                    </div>
                  </div>

                  <aside className="mt-10 rounded-md border border-rc-rule bg-rc-card p-6 md:p-8">
                    <p className="mb-2 font-math text-2xl text-rc-ink">What should your robots learn?</p>
                    <p className="mb-6 leading-relaxed text-rc-body">
                      Tell us about the work. We reply to every message.
                    </p>
                    <Button href="/#contact" arrow>
                      Talk to us
                    </Button>
                  </aside>

                  {(older || newer) && (
                    <nav aria-label="More posts" className="mt-10 grid gap-4 sm:grid-cols-2">
                      {older ? (
                        <Link
                          href={`/blog/${older.slug}`}
                          rel="prev"
                          className="group rounded-md border border-rc-rule p-5 transition-colors duration-300 hover:border-rc-amber/60"
                        >
                          <span className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-rc-muted">
                            ← Older
                          </span>
                          <span className="font-math text-lg leading-snug text-rc-ink group-hover:text-rc-gold">
                            {older.title}
                          </span>
                        </Link>
                      ) : (
                        <span className="hidden sm:block" />
                      )}
                      {newer && (
                        <Link
                          href={`/blog/${newer.slug}`}
                          rel="next"
                          className="group rounded-md border border-rc-rule p-5 text-right transition-colors duration-300 hover:border-rc-amber/60"
                        >
                          <span className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-rc-muted">
                            Newer →
                          </span>
                          <span className="font-math text-lg leading-snug text-rc-ink group-hover:text-rc-gold">
                            {newer.title}
                          </span>
                        </Link>
                      )}
                    </nav>
                  )}
                </div>

                <div className="hidden lg:block">
                  <div className="sticky top-28 space-y-6">
                    {showToc && (
                      <nav aria-label="On this page">
                        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-rc-muted">On this page</p>
                        <div className="border-l border-rc-rule pl-4">{toc}</div>
                      </nav>
                    )}
                    <CopyLinkButton />
                  </div>
                </div>
              </div>
            </Container>
          </div>
        </article>

        {related.posts.length > 0 && (
          <section aria-labelledby="related-heading" className="border-t border-rc-rule bg-rc-sand py-14 md:py-16">
            <Container>
              <div className="mx-auto max-w-[984px]">
                <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                  <h2 id="related-heading" className="font-math text-[28px] font-normal text-rc-ink">
                    {related.sameCategory ? `More on ${post.category.name}` : "More from the blog"}
                  </h2>
                  <Link
                    href={related.sameCategory ? categoryHref : "/blog"}
                    className="inline-flex min-h-[44px] items-center text-rc-amber-text hover:underline"
                  >
                    See all →
                  </Link>
                </div>
                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {related.posts.map((p) => (
                    <li key={p.slug}>
                      <PostCard post={p} headingLevel={3} />
                    </li>
                  ))}
                </ul>
              </div>
            </Container>
          </section>
        )}
      </div>
    </>
  );
}

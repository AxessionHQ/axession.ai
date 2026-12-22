import type { MetadataRoute } from "next";
import { LAST_UPDATED, SITE_URL } from "@/content/site";
import { extraPageNumbers, getCategoriesWithPosts, getPublishedPosts } from "@/lib/blog";

// Listed pages: /, /warehouses, /hospitality, /partners, /operators, /privacy, /terms. Answer pages are off (ANSWER_PAGES_LIVE),
// so they're not listed here. The blog index and its posts are listed once at least one post is published (drafts
// and future-dated posts never are).
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPublishedPosts();
  const blog: MetadataRoute.Sitemap = posts.length
    ? [
        { url: `${SITE_URL}/blog`, lastModified: new Date(`${posts[0].updated}T00:00:00Z`), changeFrequency: "weekly", priority: 0.6 },
        ...extraPageNumbers(posts.length).map((page) => ({ url: `${SITE_URL}/blog/page/${page}`, priority: 0.3 })),
        ...getCategoriesWithPosts(posts).flatMap(({ category, count }) => {
          const latest = posts.find((p) => p.category.slug === category.slug)!;
          const base = `${SITE_URL}/blog/category/${category.slug}`;
          return [
            { url: base, lastModified: new Date(`${latest.updated}T00:00:00Z`), priority: 0.4 },
            ...extraPageNumbers(count).map((page) => ({ url: `${base}/page/${page}`, priority: 0.3 })),
          ];
        }),
        ...posts.map((post) => ({
          url: `${SITE_URL}/blog/${post.slug}`,
          lastModified: new Date(`${post.updated}T00:00:00Z`),
          priority: 0.5,
        })),
      ]
    : [];
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(`${LAST_UPDATED}T00:00:00Z`),
      changeFrequency: "monthly",
      priority: 1,
    },
    { url: `${SITE_URL}/warehouses`, lastModified: new Date(`${LAST_UPDATED}T00:00:00Z`), priority: 0.9 },
    { url: `${SITE_URL}/hospitality`, lastModified: new Date(`${LAST_UPDATED}T00:00:00Z`), priority: 0.9 },
    { url: `${SITE_URL}/partners`, lastModified: new Date(`${LAST_UPDATED}T00:00:00Z`), priority: 0.7 },
    { url: `${SITE_URL}/operators`, lastModified: new Date(`${LAST_UPDATED}T00:00:00Z`), priority: 0.6 },
    { url: `${SITE_URL}/terms`, lastModified: new Date(`${LAST_UPDATED}T00:00:00Z`), priority: 0.3 },
    { url: `${SITE_URL}/privacy`, lastModified: new Date(`${LAST_UPDATED}T00:00:00Z`), priority: 0.3 },
    ...blog,
  ];
}

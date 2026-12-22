import { readdirSync, readFileSync } from "fs";
import { join } from "path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import { blogCategories, getCategory, POSTS_PER_PAGE, type BlogCategory } from "@/content/blog-page";

/**
 * The blog: Markdown files in content/blog/, read and checked at build time. No CMS, no database: adding a file and
 * deploying publishes it. Every page, the sitemap, the RSS feed, llms.txt and the structured data read posts from
 * here, so they stay in step.
 *
 * A post is left out of production builds while `draft: true` or while its `published` date is in the future (it goes
 * live at the first build on or after that date). In `next dev` every post is shown, drafts marked as such.
 *
 * The checks below fail the build when a post breaks a site rule (CLAUDE.md: claims discipline, no "AI" in headings,
 * the banned-phrase list). Fix the post; don't loosen the check.
 */

const BLOG_DIR = join(process.cwd(), "content/blog");

export type BlogPost = {
  slug: string;
  title: string;
  /** Meta description, share text, the standfirst under the post title, and the card text on the list pages. */
  description: string;
  /** One category from content/blog-page.ts. */
  category: BlogCategory;
  /** YYYY-MM-DD. */
  published: string;
  /** YYYY-MM-DD; equals `published` when the post hasn't been updated. */
  updated: string;
  author: string;
  tags: string[];
  cover?: string;
  coverAlt?: string;
  /** Shown under the cover. Sample visuals say so ("Illustration: …"). */
  coverCaption?: string;
  draft: boolean;
  /** Markdown body, without frontmatter. */
  body: string;
  readingMinutes: number;
};

/** Author name that means "the company", rendered as the Organization in structured data. */
export const ORG_AUTHOR = "Axession";

// ---- Checks ---------------------------------------------------------------------------------------------------------

/** Phrases that must not appear in a post (CLAUDE.md "QA bar for release", BUSINESS-CONTEXT.md "Rules for copy"). */
const BANNED: { pattern: RegExp; why: string }[] = [
  { pattern: /SOC\s*2/i, why: "no certification claims" },
  { pattern: /\bcertified\b/i, why: "no certification claims" },
  { pattern: /Floor Truth/i, why: "retired name" },
  { pattern: /Plant Desk/i, why: "retired name" },
  { pattern: /training ground/i, why: "retired name" },
  { pattern: /\b3PL\b/, why: "retired positioning" },
  { pattern: /\bdetention\b/i, why: "retired positioning" },
  {
    pattern: /\breplac\w*\b(?:\W+\w+){0,4}?\W+(?:workers?|staff|people|employees|humans|jobs)\b/i,
    why: "never frame robots as replacing workers",
  },
  {
    pattern: /\b(?:workers?|staff|people|employees|humans|jobs)\b(?:\W+\w+){0,4}?\W+replac\w*/i,
    why: "never frame robots as replacing workers",
  },
  { pattern: /\blargest\b/i, why: "no superlative claims" },
  { pattern: /\bcheapest\b/i, why: "no superlative claims" },
  { pattern: /\bunique\b/i, why: "no superlative claims (BUSINESS-CONTEXT.md)" },
  {
    pattern: /data engine|data foundation|deployment layer/i,
    why: "phrase borrowed from competitors (BUSINESS-CONTEXT.md)",
  },
  { pattern: /[$₱]\s?\d/, why: "no prices" },
];

/** The frontmatter fields a post may have (content/blog/README.md). */
const FIELDS = [
  "title",
  "slug",
  "description",
  "category",
  "published",
  "updated",
  "author",
  "tags",
  "cover",
  "coverAlt",
  "coverCaption",
  "draft",
];

/** Static segments under /blog that a post slug would collide with. */
const RESERVED_SLUGS = ["category", "page"];

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function toDateString(value: unknown): string | undefined {
  if (value instanceof Date && !isNaN(value.getTime())) return value.toISOString().slice(0, 10);
  if (typeof value === "string" && DATE_RE.test(value)) return value;
  return undefined;
}

function str(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function check(file: string, problems: string[]) {
  if (problems.length) {
    throw new Error(`content/blog/${file} breaks the blog rules:\n  - ${problems.join("\n  - ")}`);
  }
}

function parseFile(file: string): BlogPost {
  const raw = readFileSync(join(BLOG_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const problems: string[] = [];

  const slug = str(data.slug) ?? file.replace(/\.md$/, "");
  const title = str(data.title);
  const description = str(data.description);
  const published = toDateString(data.published);
  const updated = toDateString(data.updated) ?? published;
  const cover = str(data.cover);
  const coverAlt = str(data.coverAlt);
  const category = getCategory(str(data.category) ?? "");

  const unknown = Object.keys(data).filter((key) => !FIELDS.includes(key));
  if (unknown.length) problems.push(`unknown frontmatter field(s): ${unknown.join(", ")}`);
  if (!SLUG_RE.test(slug)) problems.push(`slug "${slug}" must be lowercase words joined by hyphens`);
  if (RESERVED_SLUGS.includes(slug)) problems.push(`slug "${slug}" is reserved for a blog route`);
  if (!title) problems.push("title is required");
  if (!category)
    problems.push(
      data.category
        ? `category "${data.category}" isn't in content/blog-page.ts; use one of: ${blogCategories.map((c) => c.slug).join(", ")}`
        : `category is required; one of: ${blogCategories.map((c) => c.slug).join(", ")}`,
    );
  if (!description) problems.push("description is required");
  else if (description.length < 120 || description.length > 160)
    problems.push(`description is ${description.length} characters; keep it 120–160`);
  if (!published) problems.push("published is required, as YYYY-MM-DD");
  if (data.updated !== undefined && !toDateString(data.updated)) problems.push("updated must be YYYY-MM-DD");
  if (published && updated && updated < published) problems.push("updated is earlier than published");
  if (cover && !coverAlt) problems.push("cover needs coverAlt");
  if (cover && !cover.startsWith("/images/blog/"))
    problems.push("cover must be under /images/blog/ (no remote images)");

  // No "AI" in <title>, <h1> or <h2>. The post title is the page's <h1> and part of <title>.
  if (title && /\bAI\b/.test(title)) problems.push(`title contains "AI"`);
  for (const line of content.split("\n")) {
    if (/^#\s/.test(line)) problems.push(`"${line}": don't use "#" in the body; the title is the page's only <h1>`);
    if (/^##\s/.test(line) && /\bAI\b/.test(line)) problems.push(`heading "${line}" contains "AI"`);
  }
  if (/!\[\s*\]\(/.test(content)) problems.push("an image has empty alt text");
  if (/!\[[^\]]*\]\((?!\/images\/blog\/)/.test(content))
    problems.push("body images must be under /images/blog/ (no remote images)");

  const searchable = [title, description, str(data.coverCaption), content].join("\n");
  for (const { pattern, why } of BANNED) {
    const match = searchable.match(pattern);
    if (match) problems.push(`"${match[0]}" (${why})`);
  }

  check(file, problems);

  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: title!,
    description: description!,
    category: category!,
    published: published!,
    updated: updated!,
    author: str(data.author) ?? ORG_AUTHOR,
    tags: Array.isArray(data.tags) ? data.tags.filter((t: unknown): t is string => typeof t === "string") : [],
    cover,
    coverAlt,
    coverCaption: str(data.coverCaption),
    draft: data.draft === true,
    body: content.trim(),
    readingMinutes: Math.max(1, Math.round(words / 220)),
  };
}

// ---- Loading --------------------------------------------------------------------------------------------------------

let cache: BlogPost[] | undefined;

/** Every post in content/blog, drafts included, newest first. Throws if any post breaks a rule. */
function allPostsIncludingDrafts(): BlogPost[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  let files: string[] = [];
  try {
    files = readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md") && !f.startsWith("_") && f !== "README.md");
  } catch {
    files = [];
  }
  const posts = files.map(parseFile);
  const seen = new Set<string>();
  for (const post of posts) {
    if (seen.has(post.slug)) throw new Error(`Two blog posts share the slug "${post.slug}".`);
    seen.add(post.slug);
  }
  posts.sort((a, b) =>
    a.published === b.published ? a.title.localeCompare(b.title) : a.published < b.published ? 1 : -1,
  );
  cache = posts;
  return posts;
}

/** True when the post is public: not a draft, and its date has arrived. */
export function isPublished(post: BlogPost, today = new Date().toISOString().slice(0, 10)) {
  return !post.draft && post.published <= today;
}

/** Posts to build pages for: published posts in production; every post in development (drafts previewable). */
export function getPosts(): BlogPost[] {
  const posts = allPostsIncludingDrafts();
  return process.env.NODE_ENV === "production" ? posts.filter((p) => isPublished(p)) : posts;
}

/** Published posts only, in every environment: for the sitemap, RSS feed and llms.txt. */
export function getPublishedPosts(): BlogPost[] {
  return allPostsIncludingDrafts().filter((p) => isPublished(p));
}

export function getPost(slug: string): BlogPost | undefined {
  return getPosts().find((p) => p.slug === slug);
}

/** Posts in a category (same environment rules as getPosts). */
export function getPostsInCategory(categorySlug: string): BlogPost[] {
  return getPosts().filter((p) => p.category.slug === categorySlug);
}

/** Categories that have at least one post to show. */
export function getCategoriesWithPosts(posts = getPosts()): { category: BlogCategory; count: number }[] {
  return blogCategories
    .map((category) => ({ category, count: posts.filter((p) => p.category.slug === category.slug).length }))
    .filter((c) => c.count > 0);
}

/** One numbered page of a list. Page 1 is the list's own URL; later pages are …/page/<n>. */
export function paginate<T>(items: T[], page: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / POSTS_PER_PAGE));
  return { items: items.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE), page, totalPages };
}

/** Page numbers beyond the first, for generateStaticParams of the …/page/[page] routes. */
export function extraPageNumbers(count: number): string[] {
  const totalPages = Math.ceil(count / POSTS_PER_PAGE);
  return Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => String(i + 2));
}

/** Older and newer neighbours, by date, for the previous/next links. */
export function getAdjacentPosts(slug: string): { older?: BlogPost; newer?: BlogPost } {
  const posts = getPosts();
  const i = posts.findIndex((p) => p.slug === slug);
  return { newer: i > 0 ? posts[i - 1] : undefined, older: i >= 0 ? posts[i + 1] : undefined };
}

/** Up to three other posts in the same category; when there are none, the latest other posts. */
export function getRelatedPosts(post: BlogPost, limit = 3): { posts: BlogPost[]; sameCategory: boolean } {
  const others = getPosts().filter((p) => p.slug !== post.slug);
  const same = others.filter((p) => p.category.slug === post.category.slug);
  return same.length
    ? { posts: same.slice(0, limit), sameCategory: true }
    : { posts: others.slice(0, limit), sameCategory: false };
}

// ---- Rendering ------------------------------------------------------------------------------------------------------

type HastNode = { type: string; tagName?: string; properties?: Record<string, unknown>; children?: HastNode[] };

/** Lazy-load body images, and open off-site links safely. */
function rehypeSiteDefaults() {
  return (tree: HastNode) => {
    const walk = (node: HastNode) => {
      if (node.type === "element" && node.properties) {
        if (node.tagName === "img") {
          node.properties.loading = "lazy";
          node.properties.decoding = "async";
        }
        const href = node.properties.href;
        if (node.tagName === "a" && typeof href === "string" && /^https?:\/\//.test(href)) {
          node.properties.rel = ["noopener", "noreferrer"];
        }
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}

/**
 * Markdown to HTML. Raw HTML in a post is dropped (remark-rehype's default), so posts can't inject scripts or styles.
 * Headings get ids (rehype-slug), so every section can be linked to.
 */
export async function renderMarkdown(markdown: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeSiteDefaults)
    .use(rehypeStringify)
    .process(markdown);
  return String(file);
}

/** The rendered post's `<h2>` headings, for the "On this page" list, with the ids rehype-slug gave them. */
export function postHeadings(html: string): { id: string; text: string }[] {
  const decode = (s: string) =>
    s
      .replace(/<[^>]+>/g, "")
      .replace(/&#x27;|&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&amp;/g, "&");
  return Array.from(html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)).map((m) => ({ id: m[1], text: decode(m[2]) }));
}

export function formatPostDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Copy for the blog list pages (/blog, /blog/category/<slug>) and the blog's categories. Posts themselves are Markdown
 * files in content/blog/ (how to write one: content/blog/README.md); lib/blog.ts reads and checks them.
 */
export const blogIndex = {
  eyebrow: "Blog",
  heading: "Notes from the floor",
  /** Meta description and the line under the heading. 120–160 characters. */
  description:
    "Notes from Axession on teaching robots real work: how skilled people capture tasks with consent, and what robots need to learn hotel and warehouse work.",
  empty: "No posts yet. The first notes are on their way.",
  emptyCategory: "No posts in this category yet.",
  metaTitle: "Blog | Axession",
  allLabel: "All",
};

/** Posts per list page. Past this, /blog/page/2 (and /blog/category/<slug>/page/2) appear. */
export const POSTS_PER_PAGE = 12;

export type BlogCategory = {
  /** URL segment: /blog/category/<slug>. Don't change it once a post in it is published. */
  slug: string;
  name: string;
  /** Meta description and the line under the category heading. 120–160 characters. */
  description: string;
};

/**
 * The fixed list of categories. Every post names exactly one, by slug (`category:` in its frontmatter); the build
 * fails on anything not listed here. Order here is the order of the category links.
 */
export const blogCategories: BlogCategory[] = [
  {
    slug: "capture-and-data",
    name: "Capture & data",
    description:
      "How Axession captures real work for robots: first-person video, hand tracking, mistakes and recoveries, labelled in the format robotics teams train on.",
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    description:
      "Notes from Axession on hospitality work and robots: what hotel tasks look like up close, and how partner sites take part in teaching machines, with consent.",
  },
  {
    slug: "warehouse-and-logistics",
    name: "Warehouse & logistics",
    description:
      "Notes from Axession on warehouse and logistics work: picking, packing and handling, and what robots need to learn to take on the physical work safely.",
  },
  {
    slug: "consent-and-privacy",
    name: "Consent & privacy",
    description:
      "How Axession handles consent and privacy: site agreements, worker opt-in, masking faces and trade secrets, and a chain-of-custody record for every clip.",
  },
  {
    slug: "company",
    name: "Company notes",
    description:
      "News and notes from Axession: what we're building in the Philippines, how we work with partners, and where teaching machines real work is heading next.",
  },
];

export function getCategory(slug: string): BlogCategory | undefined {
  return blogCategories.find((c) => c.slug === slug);
}

/**
 * Structured data (JSON-LD) for every page, built from the same arrays the pages render (content/*.ts), so the
 * markup and the visible text can't drift apart. Each page renders one graph through components/seo/JsonLd.tsx.
 *
 * Rules: no `offers` or prices anywhere; FAQPage only lists questions that are visible on that page; capabilities
 * carry their honest status in the description; no registered address until the Philippine entity is registered.
 */
import { faq as allFaq, pillars, sectors } from "@/content/home";
import { blogIndex, type BlogCategory } from "@/content/blog-page";
import { ORG_AUTHOR, type BlogPost } from "@/lib/blog";
import { SUPPORT_EMAIL } from "@/content/legal";
import { CANONICAL_DEFINITION, LINKEDIN_URL, SHORT_DEFINITION, SITE_NAME, SITE_URL, TAGLINE } from "@/content/site";

type FaqItem = { question: string; answer: string };

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const PHILIPPINES = { "@type": "Country", name: "Philippines" };

function absolute(path: string) {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

/** The generated share image for a route (each route's opengraph-image.tsx). */
function shareImage(path: string) {
  return path === "/" ? `${SITE_URL}/opengraph-image` : `${SITE_URL}${path}/opengraph-image`;
}

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo/logo-amber-512.png`, width: 512, height: 512 },
    slogan: TAGLINE,
    description: CANONICAL_DEFINITION,
    // No registered address yet (Philippine entity not yet registered); areaServed stands in until one exists.
    areaServed: PHILIPPINES,
    knowsAbout: [
      "Physical AI",
      "Robot training data",
      "Egocentric video",
      "Hand tracking",
      "Teleoperation",
      "Real-to-sim scanning",
      "Robot remote supervision",
      "Hospitality operations",
      "Warehouse and logistics operations",
    ],
    contactPoint: [
      { "@type": "ContactPoint", contactType: "customer support", email: SUPPORT_EMAIL, areaServed: PHILIPPINES, availableLanguage: ["English", "Filipino"] },
    ],
    sameAs: [LINKEDIN_URL],
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description: SHORT_DEFINITION,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

function webPageSchema({
  path,
  name,
  description,
  type = "WebPage",
  imagePath = path,
}: {
  path: string;
  name: string;
  description: string;
  type?: string;
  /** Route whose share image represents the page (numbered list pages use their first page's). */
  imagePath?: string;
}) {
  const url = absolute(path);
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    primaryImageOfPage: { "@type": "ImageObject", url: shareImage(imagePath), width: 1200, height: 630 },
    ...(path === "/" ? {} : { breadcrumb: { "@id": `${url}#breadcrumb` } }),
  };
}

function breadcrumbSchema(path: string, name: string) {
  const url = absolute(path);
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name, item: url },
    ],
  };
}

/** The four capabilities as Service nodes. Status goes in the description, so nothing reads as available when it isn't. */
function capabilitySchemas() {
  return pillars.items.map((item) => ({
    "@type": "Service",
    "@id": `${SITE_URL}/#service-${item.title.toLowerCase()}`,
    name: `${item.title} (${SITE_NAME})`,
    serviceType: item.title,
    description: `${item.line} Status: ${item.statusLabel}.`,
    provider: { "@id": ORG_ID },
    areaServed: PHILIPPINES,
    audience: { "@type": "BusinessAudience", name: "Robotics and AI teams" },
  }));
}

function faqSchema(path: string, items: FaqItem[]) {
  return {
    "@type": "FAQPage",
    "@id": `${absolute(path)}#faq`,
    isPartOf: { "@id": `${absolute(path)}#webpage` },
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** FAQ items for a page, in the shared list's order, by exact question text. */
export function faqFor(questions: string[]): FaqItem[] {
  return allFaq.filter((item) => questions.includes(item.question));
}

function graph(nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

/** Homepage: who we are, the site, and the four capabilities (shown in "What we do"). */
export function homepageGraph({ description }: { description: string }) {
  return graph([
    organizationSchema(),
    websiteSchema(),
    webPageSchema({ path: "/", name: "Axession: We teach machines real work", description }),
    ...capabilitySchemas(),
  ]);
}

/** Sector pages (/warehouses, /hospitality): page, breadcrumb and the visible FAQ. */
export function sectorGraph({ path, name, description, faqQuestions }: { path: string; name: string; description: string; faqQuestions: string[] }) {
  const sector = sectors.spotlight.find((s) => s.href === path);
  return graph([
    organizationSchema(),
    {
      ...webPageSchema({ path, name, description }),
      ...(sector ? { keywords: sector.examples.split(" · ").join(", ") } : {}),
    },
    breadcrumbSchema(path, sector?.title ?? name),
    faqSchema(path, faqFor(faqQuestions)),
  ]);
}

/** /partners: page, breadcrumb, the four capabilities and the visible FAQ. */
export function partnersGraph({ description, faqQuestions }: { description: string; faqQuestions: string[] }) {
  return graph([
    organizationSchema(),
    webPageSchema({ path: "/partners", name: "Axession for robotics and AI teams", description }),
    breadcrumbSchema("/partners", "For robotics and AI teams"),
    ...capabilitySchemas(),
    faqSchema("/partners", faqFor(faqQuestions)),
  ]);
}

/**
 * /operators: page and breadcrumb only. No JobPosting on purpose: the page is a candidate pool, not a job opening,
 * and job markup for a role that isn't open would mislead search.
 */
export function operatorsGraph({ description }: { description: string }) {
  return graph([
    organizationSchema(),
    webPageSchema({ path: "/operators", name: "Join the Proving Ground at Axession", description }),
    breadcrumbSchema("/operators", "Join the Proving Ground"),
  ]);
}

/** /terms and /privacy. */
export function legalGraph({ path, name, description }: { path: string; name: string; description: string }) {
  return graph([organizationSchema(), webPageSchema({ path, name, description }), breadcrumbSchema(path, name)]);
}

function blogBreadcrumb(path: string, trail: { name: string; path: string }[]) {
  const items = [{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, ...trail];
  return {
    "@type": "BreadcrumbList",
    "@id": `${absolute(path)}#breadcrumb`,
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: absolute(item.path) })),
  };
}

/** The list of posts on a list page, as an ItemList the CollectionPage points to. */
function postList(path: string, posts: BlogPost[]) {
  return {
    "@type": "ItemList",
    "@id": `${absolute(path)}#posts`,
    itemListElement: posts.map((post, i) => ({ "@type": "ListItem", position: i + 1, url: absolute(`/blog/${post.slug}`) })),
  };
}

/** /blog (and its numbered pages): the Blog node, the page, breadcrumb and the posts listed on it. */
export function blogIndexGraph({ path = "/blog", posts }: { path?: string; posts: BlogPost[] }) {
  const blogUrl = absolute("/blog");
  return graph([
    organizationSchema(),
    {
      ...webPageSchema({ path, name: blogIndex.heading, description: blogIndex.description, type: "CollectionPage", imagePath: "/blog" }),
      mainEntity: { "@id": `${absolute(path)}#posts` },
    },
    path === "/blog" ? breadcrumbSchema("/blog", "Blog") : blogBreadcrumb(path, []),
    {
      "@type": "Blog",
      "@id": `${blogUrl}#blog`,
      url: blogUrl,
      name: `${SITE_NAME} blog`,
      description: blogIndex.description,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
    postList(path, posts),
  ]);
}

/** /blog/category/<slug> (and its numbered pages): a CollectionPage of the category's posts. */
export function blogCategoryGraph({ path, category, posts }: { path: string; category: BlogCategory; posts: BlogPost[] }) {
  const firstPage = `/blog/category/${category.slug}`;
  return graph([
    organizationSchema(),
    {
      ...webPageSchema({
        path,
        name: `${category.name}: ${SITE_NAME} blog`,
        description: category.description,
        type: "CollectionPage",
        imagePath: firstPage,
      }),
      mainEntity: { "@id": `${absolute(path)}#posts` },
    },
    blogBreadcrumb(path, [{ name: category.name, path: firstPage }]),
    postList(path, posts),
  ]);
}

/**
 * A blog post: BlogPosting (dates, author, publisher, image, section), its page and the breadcrumb
 * Home › Blog › Category › Post.
 */
export function blogPostGraph({ post }: { post: BlogPost }) {
  const path = `/blog/${post.slug}`;
  const url = absolute(path);
  const author =
    post.author === ORG_AUTHOR ? { "@id": ORG_ID } : { "@type": "Person", name: post.author, worksFor: { "@id": ORG_ID } };
  const images = [
    ...(post.cover ? [{ "@type": "ImageObject", url: `${SITE_URL}${post.cover}`, caption: post.coverCaption ?? post.coverAlt }] : []),
    { "@type": "ImageObject", url: shareImage(path), width: 1200, height: 630 },
  ];
  return graph([
    organizationSchema(),
    { ...webPageSchema({ path, name: post.title, description: post.description }), mainEntity: { "@id": `${url}#article` } },
    blogBreadcrumb(path, [
      { name: post.category.name, path: `/blog/category/${post.category.slug}` },
      { name: post.title, path },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      mainEntityOfPage: { "@id": `${url}#webpage` },
      isPartOf: { "@id": `${absolute("/blog")}#blog` },
      headline: post.title,
      description: post.description,
      articleSection: post.category.name,
      datePublished: `${post.published}T00:00:00Z`,
      dateModified: `${post.updated}T00:00:00Z`,
      author,
      publisher: { "@id": ORG_ID },
      image: images,
      inLanguage: "en",
      wordCount: post.body.split(/\s+/).filter(Boolean).length,
      ...(post.tags.length ? { keywords: post.tags.join(", ") } : {}),
    },
  ]);
}

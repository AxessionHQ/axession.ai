/**
 * Site-wide copy and facts, shared by the homepage, metadata, structured data and llms.txt.
 * Source: technical-specs/59-landing-page-v2/tasks/14-mission-and-sectors-revision.md §3.9 (mission/vision
 * 2026-11-28; replaces the task-12 "training ground for autonomous logistics" wording), not doc 44.
 * Change the wording here and everything that reads it follows.
 */

/** Canonical definition, used verbatim everywhere. Also FAQ 1's answer (design §3.12). */
export const CANONICAL_DEFINITION =
  "Rancada teaches machines real work. It captures real tasks done by skilled people, with consent, and turns them into data, simulation-ready scans, teleoperated demonstrations and remote supervision for robotics and AI teams, starting with hospitality, warehouses and logistics in the Philippines. Its long-term aim is to build automation at home for the industries it serves.";

/** Short form, for places where space is limited. */
export const SHORT_DEFINITION =
  "Rancada captures, simulates, trains and supervises robots on real work done by skilled people, starting with hotels, warehouses and logistics in the Philippines.";

/** Company statement (task 14 §3.9). */
export const COMPANY_STATEMENT = "We teach machines real work, then build the automation our industries run on.";

/** The sentence that discloses AI, in the body and FAQ, never in headlines or titles (design §8). */
export const AI_DISCLOSURE =
  "It uses AI models to read documents and images and draft the follow-up; people check uncertain results and your team approves.";

/** The image used for every social-sharing preview (Open Graph and Twitter). */
export const SOCIAL_IMAGE = {
  url: "/images/logo/RANCADA-header.jpg",
  width: 1180,
  height: 267,
  alt: "Rancada",
};

/** Short, public-facing line (footer, nav, llms.txt heading). The mission statement itself, kept punchy. */
export const TAGLINE = "We teach machines real work.";

/** Canonical origin, used for sitemap, robots, llms.txt and structured data. */
export const SITE_URL = "https://rancada.com";

/**
 * Date shown as "Last updated" and used in sitemap lastModified. Set to the spec date until the Founder sets the
 * cutover release date (task 08); update it then.
 */
export const LAST_UPDATED = "2026-11-28";

export const LINKEDIN_URL = "https://www.linkedin.com/company/rancada";

/**
 * No scheduling link: the contact section is the request form. The homepage uses the short "I'm a…" form
 * (simpleContact); /partners, /warehouses and /hospitality use the two-option form (partner, call).
 */

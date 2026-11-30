/**
 * Site-wide copy and facts, shared by the homepage, metadata, structured data and llms.txt.
 * Positioning and copy rules: BUSINESS-CONTEXT.md.
 * Change the wording here and everything that reads it follows.
 */

/** Canonical definition, used verbatim everywhere. Also FAQ 1's answer. */
// Previous canonical definition (capability-first, replaced 2026-11-30 by the hybrid positioning decision):
// export const CANONICAL_DEFINITION =
//   "Axession teaches machines real work. It captures real tasks done by skilled people, with consent, and turns them into data, simulation-ready scans, teleoperated demonstrations and remote supervision for robotics and AI teams, starting with hospitality, warehouses and logistics in the Philippines. Its long-term aim is to build automation at home for the industries it serves.";
export const CANONICAL_DEFINITION =
  "Axession teaches machines real work. Skilled hospitality and warehouse professionals demonstrate real tasks, evaluate robots on them and, over time, operate robots remotely, with consent from every site and worker. Robotics teams receive the work as training-ready data and pay for accepted work, not headcount. Axession starts in the Philippines and does not build robots or models; its long-term aim is to build and service automation at home, with the robot makers it works with.";

/** Short form, for places where space is limited. */
// Previous short definition (capability-first, replaced 2026-11-30 by the hybrid positioning decision):
// export const SHORT_DEFINITION =
//   "Axession captures, simulates, trains and supervises robots on real work done by skilled people, starting with hotels, warehouses and logistics in the Philippines.";
export const SHORT_DEFINITION =
  "Axession provides demonstrations, evaluations and remote operation for robots, by skilled hospitality and warehouse professionals in the Philippines, delivered as training-ready data.";

/** Company statement (the mission). */
export const COMPANY_STATEMENT = "We teach machines real work, then build the automation our industries run on.";

/** The sentence that discloses AI, in the body and FAQ, never in headlines or titles. */
export const AI_DISCLOSURE =
  "We use AI models to help label, check and organise the data; people review uncertain results, and every capture is done and consented to by real people.";

/** Brand name, as used in titles, Open Graph site name and structured data. */
export const SITE_NAME = "Axession";

/**
 * Social-sharing previews are generated per page at build time (lib/og.tsx, and each route's opengraph-image.tsx and
 * twitter-image.tsx), at 1200×630. Shared metadata fields come from lib/metadata.ts.
 */

/** Short, public-facing line (footer, nav, llms.txt heading). The mission statement itself, kept punchy. */
export const TAGLINE = "We teach machines real work.";

/** Canonical origin, used for sitemap, robots, llms.txt and structured data. */
export const SITE_URL = "https://axession.ai";

/**
 * Date shown as "Last updated" and used in sitemap lastModified. Update it on each release.
 */
export const LAST_UPDATED = "2026-11-28";

export const LINKEDIN_URL = "https://www.linkedin.com/company/axession";

/**
 * No scheduling link: the contact section is the request form. The homepage uses the short "I'm a…" form
 * (simpleContact); /partners, /warehouses and /hospitality use the two-option form (partner, call).
 */

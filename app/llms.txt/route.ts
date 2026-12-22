import { faq, horizons, pillars, sectors } from "@/content/home";
import { licensing } from "@/content/partners";
import { getPublishedPosts } from "@/lib/blog";
import { COMPANY_STATEMENT, CANONICAL_DEFINITION, LAST_UPDATED, SHORT_DEFINITION, SITE_URL } from "@/content/site";

// /llms.txt (llmstxt.org format): a plain-text brief for answer engines and AI assistants, built from the same
// arrays the pages render, so it can't drift from the site. Keep it factual: statuses stay honest, no prices.
export const dynamic = "force-static";

export function GET() {
  const posts = getPublishedPosts();
  const lines = [
    "# Axession",
    "",
    `> ${SHORT_DEFINITION}`,
    "",
    CANONICAL_DEFINITION,
    "",
    `Mission: ${COMPANY_STATEMENT}`,
    `Vision: ${horizons.heading}`,
    `Last updated: ${LAST_UPDATED}`,
    "",
    "## What Axession does",
    ...pillars.items.map((item) => `- ${item.title} (status: ${item.statusLabel}): ${item.line}`),
    "",
    "## Where Axession works",
    ...sectors.spotlight.map((s) => `- [${s.title}](${SITE_URL}${s.href}): ${s.line} Examples: ${s.examples.split(" · ").join(", ")}.`),
    `- Other use cases Axession is open to (no work claimed yet): ${sectors.otherUseCases.join(", ")}.`,
    "",
    "## Who it is for",
    "- Robotics and AI teams that need real-world data, simulation-ready scans, teleoperated demonstrations, test runs or remote supervision.",
    "- Hotels, warehouses, plants and training centres that partner as capture sites and share in the data revenue.",
    "- Skilled workers and operators, who opt in and are paid for the work they teach.",
    "",
    "## Consent and licensing",
    "- No capture without a signed site agreement and the written opt-in of every worker; taking part is voluntary.",
    "- Faces and trade secrets are masked; every clip has a chain-of-custody record; Axession follows the Philippine Data Privacy Act.",
    `- ${licensing.body}`,
    "- Prices are not published.",
    "",
    "## FAQ",
    ...faq.flatMap((item) => [`### ${item.question}`, item.answer, ""]),
    "## Pages",
    `- [Home](${SITE_URL}/): We teach machines real work`,
    `- [Warehouses & logistics](${SITE_URL}/warehouses): partner sites and robotics teams in warehouse and logistics work`,
    `- [Hospitality](${SITE_URL}/hospitality): partner sites and robotics teams in hospitality work`,
    `- [For robotics and AI teams](${SITE_URL}/partners): capabilities, licensing, consent`,
    `- [Join the Proving Ground](${SITE_URL}/operators): apply as a demonstrator, student or operations lead in Manila; remote robot operators later. A candidate pool, not a job opening today.`,
    `- [Privacy Policy](${SITE_URL}/privacy)`,
    `- [Terms of Use](${SITE_URL}/terms)`,
    "",
    // Published posts only; the section is left out until there is one.
    ...(posts.length
      ? [
          "## Blog",
          `- [All posts](${SITE_URL}/blog) (RSS: ${SITE_URL}/blog/feed.xml)`,
          ...posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}) (${p.category.name}, ${p.published}): ${p.description}`),
          "",
        ]
      : []),
    "## Contact",
    `- [Talk to us](${SITE_URL}/#contact)`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

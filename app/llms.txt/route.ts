import { horizons, STATUS_LABEL } from "@/content/home";
import { CANONICAL_DEFINITION, LAST_UPDATED, SHORT_DEFINITION, SITE_URL } from "@/content/site";

// /llms.txt, built from the same definitions the page uses, so the two can't drift (design §7).
export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# Rancada",
    "",
    `> ${SHORT_DEFINITION}`,
    "",
    CANONICAL_DEFINITION,
    "",
    `Last updated: ${LAST_UPDATED}`,
    "",
    "## Now, next, future",
    ...horizons.tiles.map((tile) => `- ${tile.label}: ${tile.title} (${STATUS_LABEL[tile.status]}): ${tile.line}`),
    "",
    "## Pages",
    `- [Home](${SITE_URL}/): we teach machines real work`,
    `- [Warehouses & logistics](${SITE_URL}/warehouses): picking, packing, loading and cold rooms`,
    `- [Hospitality](${SITE_URL}/hospitality): rooms, laundry and food service`,
    `- [Partners](${SITE_URL}/partners): capture, simulation, training and supervision for robotics and AI teams`,
    `- [Terms](${SITE_URL}/terms)`,
    `- [Privacy](${SITE_URL}/privacy)`,
    "",
    "## Contact",
    `- [Talk to us](${SITE_URL}/#contact)`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

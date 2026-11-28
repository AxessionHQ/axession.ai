import type { MetadataRoute } from "next";
import { LAST_UPDATED, SITE_URL } from "@/content/site";

// Design §7: /, /warehouses, /hospitality, /partners, /privacy, /terms. Answer pages are off (ANSWER_PAGES_LIVE),
// so they're not listed here. The legal pages keep their own dates in their text, so they're listed without
// lastModified.
export default function sitemap(): MetadataRoute.Sitemap {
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
    { url: `${SITE_URL}/terms`, priority: 0.3 },
    { url: `${SITE_URL}/privacy`, priority: 0.3 },
  ];
}

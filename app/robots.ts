import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";

// AI crawlers may read the public marketing pages (doc 44 §3.2). The site has no app or client paths to keep out
// of crawls, so every rule allows the whole site.
const AI_CRAWLERS = ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

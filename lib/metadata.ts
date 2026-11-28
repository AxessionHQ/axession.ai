import type { Metadata } from "next";
import { SITE_NAME } from "@/content/site";

/**
 * One place for the per-page metadata every page needs: title, description, canonical URL, and the Open Graph and
 * X (Twitter) fields social networks read. Images are not set here: each route has its own generated
 * opengraph-image.tsx and twitter-image.tsx (lib/og.tsx), which Next adds to the page automatically.
 *
 * URLs are relative; the root layout's `metadataBase` (SITE_URL) makes them absolute.
 */
export function pageMetadata({
  path,
  title,
  description,
  socialTitle,
  noIndex = false,
}: {
  /** Route path, e.g. "/" or "/warehouses". */
  path: string;
  /** The full <title>, used as is (no "| Axession" template), so include the brand. */
  title: string;
  /** Meta and social description. Aim for 120–160 characters. */
  description: string;
  /** Shorter headline for share cards. Defaults to `title`. */
  socialTitle?: string;
  noIndex?: boolean;
}): Metadata {
  const shareTitle = socialTitle ?? title;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    robots: noIndex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      locale: "en_PH",
      siteName: SITE_NAME,
      url: path,
      title: shareTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
    },
  };
}

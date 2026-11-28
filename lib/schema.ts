/**
 * Structured data for the homepage (technical-specs/59-landing-page-v2 task 07, design §7). Built from the same
 * arrays the page renders (content/home.ts, content/site.ts), so the FAQ and the page text can't drift apart.
 *
 * No `offers` or prices on either Service node.
 */
import { faq } from "@/content/home";
import { CANONICAL_DEFINITION, LINKEDIN_URL, SHORT_DEFINITION, SITE_URL } from "@/content/site";

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Rancada",
    legalName: "Rancada, Inc.",
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo/RANCADA-square-cream-bg.png`,
    description: CANONICAL_DEFINITION,
    // No registered address yet (PH registration pending, T-026); areaServed stands in until one exists.
    areaServed: { "@type": "Country", name: "Philippines" },
    sameAs: [LINKEDIN_URL],
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: "Rancada",
    description: SHORT_DEFINITION,
    publisher: { "@id": ORG_ID },
  };
}

export function faqSchema() {
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** The homepage's structured data as one graph. */
export function homepageGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      // Task 11: the homepage no longer shows the services or the FAQ, so their structured data moves off it.
      organizationSchema(),
      websiteSchema(),
    ],
  };
}

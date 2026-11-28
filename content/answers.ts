/**
 * Supporting answer pages. Off for v2 (technical-specs/59-landing-page-v2/specs/00-design.md §2, §6): the v1 freight
 * answer pages (detention, demurrage, invoice audit, glossary) don't carry over to the Plant Desk narrative, and no
 * new ones are written for this release.
 *
 * PUBLISHING: ANSWER_PAGES_LIVE stays false. While false, `/[slug]` 404s on any slug (dynamicParams is off), and
 * answer pages are left out of the sitemap, llms.txt, the footer and the homepage. The types and helpers stay so the
 * route and template compile against an empty set; write new pages here if answer pages return later.
 */

export const ANSWER_PAGES_LIVE = false;

export type AnswerSection = { heading: string; paragraphs: string[]; bullets?: string[] };
export type AnswerSource = { label: string; href: string };
export type AnswerTable = { caption: string; columns: string[]; rows: { label: string; cells: string[] }[]; highlightColumn?: number };
export type AnswerTerm = { term: string; definition: string };

export type AnswerPage = {
  slug: string;
  /** Visible H1. */
  title: string;
  /** <title> text, including the brand. */
  metaTitle: string;
  description: string;
  /** The question the page answers. */
  question: string;
  /** Direct answer, 40–60 words, quotable on its own. */
  answer: string;
  updated: string;
  sections: AnswerSection[];
  table?: AnswerTable;
  terms?: AnswerTerm[];
  sources: AnswerSource[];
  related: string[];
};

export const answerPages: AnswerPage[] = [];

export function getAnswerPage(slug: string): AnswerPage | undefined {
  return answerPages.find((page) => page.slug === slug);
}

/** Pages that are published (live), or all of them in preview. */
export function publishedAnswerPages(): AnswerPage[] {
  return ANSWER_PAGES_LIVE ? answerPages : [];
}

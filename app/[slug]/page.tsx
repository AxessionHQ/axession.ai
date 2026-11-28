import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AnswerPage from "@/components/answers/AnswerPage";
import { ANSWER_PAGES_LIVE, answerPages, getAnswerPage } from "@/content/answers";
import { SITE_URL, SOCIAL_IMAGE } from "@/content/site";

// Supporting answer pages (technical-specs/54 task 08). Only the slugs in content/answers.ts exist. Anything else is a
// 404, because dynamicParams is off.
export const dynamicParams = false;

export function generateStaticParams() {
  return answerPages.map((page) => ({ slug: page.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = getAnswerPage(params.slug);
  if (!page) return {};

  return {
    title: { absolute: page.metaTitle },
    description: page.description,
    alternates: { canonical: `/${page.slug}` },
    // Pages stay out of search until the founder has reviewed them and ANSWER_PAGES_LIVE is switched on.
    robots: ANSWER_PAGES_LIVE ? undefined : { index: false, follow: true },
    openGraph: {
      title: page.metaTitle,
      description: page.description,
      type: "article",
      url: `${SITE_URL}/${page.slug}`,
      siteName: "Rancada",
      images: [SOCIAL_IMAGE],
    },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const page = getAnswerPage(params.slug);
  if (!page) notFound();
  return <AnswerPage page={page} />;
}

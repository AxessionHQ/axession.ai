import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AnswerPage from "@/components/answers/AnswerPage";
import { ANSWER_PAGES_LIVE, answerPages, getAnswerPage } from "@/content/answers";
import { pageMetadata } from "@/lib/metadata";

// Supporting answer pages. Only the slugs in content/answers.ts exist. Anything else is a
// 404, because dynamicParams is off.
export const dynamicParams = false;

export function generateStaticParams() {
  return answerPages.map((page) => ({ slug: page.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = getAnswerPage(params.slug);
  if (!page) return {};

  // Pages stay out of search until the founder has reviewed them and ANSWER_PAGES_LIVE is switched on.
  return pageMetadata({
    path: `/${page.slug}`,
    title: page.metaTitle,
    description: page.description,
    noIndex: !ANSWER_PAGES_LIVE,
  });
}

export default function Page({ params }: { params: { slug: string } }) {
  const page = getAnswerPage(params.slug);
  if (!page) notFound();
  return <AnswerPage page={page} />;
}

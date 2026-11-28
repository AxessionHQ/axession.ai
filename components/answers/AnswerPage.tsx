import Link from "next/link";
import Button from "@/components/site/Button";
import Container from "@/components/site/Container";
import DataTable from "@/components/site/DataTable";
import JsonLd from "@/components/seo/JsonLd";
import { answerPages, type AnswerPage as Page } from "@/content/answers";
import { SITE_URL } from "@/content/site";

/**
 * One supporting answer page. Currently unreachable: content/answers.ts has no pages while answer pages are off for
 * v2 (ANSWER_PAGES_LIVE). Kept so the template is ready if answer pages return. The direct answer comes first, so
 * it is the first text an answer engine reads. Section headings are questions where the copy allows it.
 */
export default function AnswerPage({ page }: { page: Page }) {
  const pageUrl = `${SITE_URL}/${page.slug}`;

  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Axession", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: page.title, item: pageUrl },
    ],
  };

  const graph: object[] = [breadcrumb];
  if (page.terms) {
    graph.push({
      "@type": "DefinedTermSet",
      "@id": `${pageUrl}#terms`,
      name: page.title,
      hasDefinedTerm: page.terms.map((t) => ({ "@type": "DefinedTerm", name: t.term, description: t.definition })),
    });
  }

  const related = page.related
    .map((slug) => answerPages.find((p) => p.slug === slug))
    .filter((p): p is Page => Boolean(p));

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": graph }} />

      <article className="bg-rc-cream pb-24 pt-36 md:pb-32 md:pt-40">
        <Container>
          <div className="max-w-[760px]">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-rc-muted">
              <ol className="flex flex-wrap gap-2">
                <li>
                  <Link href="/" className="underline underline-offset-4 hover:text-rc-gold">
                    Axession
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-rc-body">
                  {page.title}
                </li>
              </ol>
            </nav>

            <h1 className="font-math mb-6 text-4xl font-normal leading-[1.1] text-rc-gold md:text-[46px]">{page.title}</h1>

            <p className="mb-4 text-xl font-light leading-relaxed text-rc-ink">{page.answer}</p>
            <p className="mb-12 text-sm text-rc-muted">Last updated: {page.updated}</p>

            {page.sections.map((section, i) => (
              <section key={section.heading} className="mb-12" aria-labelledby={`section-${i}`}>
                <h2
                  id={`section-${i}`}
                  className="font-math mb-4 text-2xl font-normal leading-snug text-rc-gold md:text-[28px]"
                >
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)} className="mb-4 text-[17px] leading-relaxed text-rc-body">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-2 list-disc space-y-2 pl-6 text-[17px] leading-relaxed text-rc-body marker:text-rc-amber-text">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {page.table && (
              <div className="mb-12">
                <DataTable
                  caption={page.table.caption}
                  columns={page.table.columns}
                  rows={page.table.rows}
                  highlightColumn={page.table.highlightColumn}
                  minWidth={page.table.columns.length > 1 ? 720 : 420}
                />
              </div>
            )}

            {page.terms && (
              <dl className="mb-12 divide-y divide-rc-rule border-y border-rc-rule">
                {page.terms.map((t) => (
                  <div key={t.term} className="grid gap-2 py-5 md:grid-cols-[200px_1fr] md:gap-8">
                    <dt className="font-medium text-rc-ink">{t.term}</dt>
                    <dd className="text-[16px] leading-relaxed text-rc-body">{t.definition}</dd>
                  </div>
                ))}
              </dl>
            )}

            {page.sources.length > 0 && (
              <div className="mb-12">
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-rc-muted">Sources</h2>
                <ul className="list-disc space-y-2 pl-6 text-[15px] text-rc-body marker:text-rc-amber-text">
                  {page.sources.map((s) => (
                    <li key={s.href}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-rc-amber-text underline underline-offset-4"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {related.length > 0 && (
              <div className="mb-12">
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-rc-muted">Related</h2>
                <ul className="space-y-2 text-[16px]">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link href={`/${r.slug}`} className="text-rc-gold underline underline-offset-4 hover:text-rc-amber-text">
                        {r.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rc-night rounded-[6px] bg-rc-night p-8 text-rc-paper md:p-10">
              <p className="font-math mb-3 text-2xl text-rc-paper">Start a free Floor Truth Check</p>
              <p className="mb-6 text-[16px] leading-relaxed text-rc-paper/85">
                Two weeks, no install, nothing sent on your behalf. You keep the report.
              </p>
              <Button href="/#contact?type=floor_check" arrow>
                Request my check
              </Button>
            </div>
          </div>
        </Container>
      </article>
    </>
  );
}

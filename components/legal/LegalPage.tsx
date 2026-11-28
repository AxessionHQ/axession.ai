import Container from "@/components/site/Container";
import JsonLd from "@/components/seo/JsonLd";
import { legalGraph } from "@/lib/schema";
import { LAST_UPDATED } from "@/content/site";
import type { LegalBlock, LegalDoc, LegalPara } from "@/content/legal";

/**
 * Shared layout for /terms and /privacy: a title band, a contents list, then numbered sections. Copy lives in
 * content/legal.ts. Uses the site's colour tokens (dark canvas, readable measure).
 */

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function Para({ para }: { para: LegalPara }) {
  if (typeof para === "string") return <>{para}</>;
  return (
    <>
      <strong className="font-medium text-rc-ink">{para.label}</strong> {para.text}
    </>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "object" && "list" in block) {
    return (
      <ul className="space-y-2 pl-5">
        {block.list.map((item, i) => (
          <li key={i} className="list-disc marker:text-rc-amber">
            <Para para={item} />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p>
      <Para para={block} />
    </p>
  );
}

export default function LegalPage({ doc, path }: { doc: LegalDoc; path: string }) {
  return (
    <>
      <JsonLd data={legalGraph({ path, name: doc.title, description: doc.description })} />
      <section className="bg-ledger bg-rc-cream pb-16 pt-40 md:pb-20 md:pt-44">
        <Container>
          <div className="max-w-[760px]">
            <p className="mb-5 font-mono text-xs font-medium uppercase tracking-[0.2em] text-rc-gold">Legal</p>
            <h1 className="font-math mb-6 text-4xl font-normal leading-[1.1] text-rc-gold md:text-[48px]">{doc.title}</h1>
            <p className="mb-6 font-mono text-sm text-rc-muted">Last updated: {formatDate(LAST_UPDATED)}</p>
            <p className="text-lg leading-relaxed text-rc-body">{doc.intro}</p>
          </div>
        </Container>
      </section>

      <section className="border-t border-rc-rule bg-rc-cream py-16 md:py-20">
        <Container>
          <div className="max-w-[760px]">
            <nav aria-label="Contents" className="mb-14 rounded-[6px] border border-rc-rule bg-rc-card p-6">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-rc-muted">Contents</p>
              <ol className="grid gap-1 sm:grid-cols-2">
                {doc.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="inline-flex min-h-[44px] items-center text-[15px] text-rc-amber-text hover:underline sm:min-h-0 sm:py-1"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="space-y-12">
              {doc.sections.map((section) => (
                <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="scroll-mt-24">
                  <h2 id={`${section.id}-heading`} className="font-math mb-4 text-2xl font-normal text-rc-ink md:text-[28px]">
                    {section.title}
                  </h2>
                  <div className="space-y-4 text-[16px] leading-relaxed text-rc-body">
                    {section.body.map((block, i) => (
                      <Block key={i} block={block} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

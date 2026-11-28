import Container from "@/components/site/Container";
import Card from "@/components/site/Card";
import Section from "@/components/site/Section";
import Faq from "@/components/homepage/Faq";
import JsonLd from "@/components/seo/JsonLd";
import { faqFor, sectorGraph } from "@/lib/schema";
import ContactSection from "@/components/homepage/ContactSection";

/**
 * Shared layout for /warehouses and /hospitality. Keeps the two
 * sector pages from drifting apart: hero, example tasks, then the shared partner offer, FAQ and contact form.
 */
export default function SectorPageLayout({
  path,
  pageName,
  hero,
  examples,
  faqQuestions,
}: {
  /** Route path, e.g. "/warehouses" (structured data). */
  path: string;
  /** Page name for structured data, e.g. the <title> without the brand. */
  pageName: string;
  hero: { eyebrow: string; headline: string; underline: string };
  examples: { eyebrow: string; heading: string; items: { title: string; body: string }[] };
  faqQuestions: string[];
}) {
  const pageFaq = faqFor(faqQuestions);

  return (
    <>
      <JsonLd data={sectorGraph({ path, name: pageName, description: hero.underline, faqQuestions })} />
      <section className="bg-ledger bg-rc-cream pb-16 pt-44 md:pb-24">
        <Container>
          <div className="max-w-[760px]">
            <p className="mb-5 text-xs font-mono font-medium uppercase tracking-[0.2em] text-rc-gold">{hero.eyebrow}</p>
            <h1 className="font-math mb-6 text-4xl font-normal leading-[1.1] text-rc-gold md:text-[52px]">
              {hero.headline}
            </h1>
            <p className="mb-10 text-lg font-light leading-relaxed text-rc-body">{hero.underline}</p>
          </div>
        </Container>
      </section>

      <Section id="examples" tone="sand" eyebrow={examples.eyebrow} heading={examples.heading}>
        <ul className="grid gap-4 md:grid-cols-3">
          {examples.items.map((item) => (
            <li key={item.title}>
              <Card className="h-full p-6">
                <p className="font-math text-xl text-rc-gold">{item.title}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-rc-body">{item.body}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="partner"
        tone="cream"
        eyebrow="Partner with us"
        heading="Earn from the work you already do."
        lead="With consent and a share of the revenue, and first in line when automation arrives."
      />

      <Faq items={pageFaq} />
      <ContactSection defaultType="partner" />
    </>
  );
}

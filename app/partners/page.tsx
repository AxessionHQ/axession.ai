import Image from "next/image";
import { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Container from "@/components/site/Container";
import Section from "@/components/site/Section";
import StatusTile from "@/components/site/StatusTile";
import type { IconName } from "@/components/site/Icon";
import ContactSection from "@/components/homepage/ContactSection";
import { hero, blocks, licensing, consent, faqQuestions } from "@/content/partners";
import Faq from "@/components/homepage/Faq";
import JsonLd from "@/components/seo/JsonLd";
import { faqFor, partnersGraph } from "@/lib/schema";
import CapabilityExtras from "@/components/visuals/CapabilityExtras";

/**
 * /partners: robotics and AI teams, built on the four homepage capabilities. Status chips
 * keep the same claims discipline as the homepage: nothing here is promised as available today beyond "pilot".
 */
export const metadata: Metadata = pageMetadata({
  path: "/partners",
  title: "Real-World Robot Data, Training and Supervision for Robotics Teams | Axession",
  socialTitle: hero.headline,
  description: hero.underline,
});

export default function PartnersPage() {
  return (
    <>
      <JsonLd data={partnersGraph({ description: hero.underline, faqQuestions })} />
      <section className="bg-rc-night rc-night pb-16 pt-44 md:pb-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-14">
            <div className="max-w-[640px]">
              <p className="mb-5 text-xs font-mono font-medium uppercase tracking-[0.2em] text-rc-glow">{hero.eyebrow}</p>
              <h1 className="font-math mb-6 text-4xl font-normal leading-[1.1] text-rc-paper md:text-[52px]">
                {hero.headline}
              </h1>
              <p className="text-lg font-light leading-relaxed text-rc-paper/85">{hero.underline}</p>
            </div>

            <figure className="m-0">
              <Image
                src="/images/backgrounds/operator.png"
                alt=""
                width={2400}
                height={1500}
                priority
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="h-auto w-full"
              />
            </figure>
          </div>
        </Container>
      </section>

      <Section id="data" tone="cream" heading="What we can offer partners">
        <ul className="grid gap-4 md:grid-cols-2">
          {blocks.map((block) => (
            <li key={block.title}>
              <StatusTile icon={block.icon as IconName} title={block.title} line={block.line} status={block.status} />
              <CapabilityExtras items={block.extras ?? []} />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="licensing" tone="sand" heading={licensing.heading} lead={licensing.body} />

      <Section id="consent" tone="cream" heading={consent.heading} lead={consent.body} />

      <Faq items={faqFor(faqQuestions)} />

      <ContactSection defaultType="partner" />
    </>
  );
}

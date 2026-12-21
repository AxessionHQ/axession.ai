import { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Container from "@/components/site/Container";
import RecaptchaGate from "@/components/homepage/RecaptchaGate";
import ApplyForm from "@/components/operators/ApplyForm";
import JsonLd from "@/components/seo/JsonLd";
import { operatorsGraph } from "@/lib/schema";
import { hero } from "@/content/operators";

/**
 * /operators: the application page for demonstrators, students, the Proving Ground lead and (later) remote
 * operators. Light theme (`.rc-light` in styles/index.css): a short header, the form centred right under it, and the
 * "we're early" note below the form. The form posts to the "Applicants" tab (request type "apply").
 * No pay amounts and no job-opening promises (content/operators.ts).
 */
export const metadata: Metadata = pageMetadata({
  path: "/operators",
  title: "Join the Proving Ground: Work With Robots in Manila | Axession",
  socialTitle: hero.headline,
  description: hero.underline,
});

export default function OperatorsPage() {
  return (
    <>
      <JsonLd data={operatorsGraph({ description: hero.underline })} />
      {/* Dark strip behind the fixed header: its logo is white and its background is clear until you scroll, so it
          needs a dark backdrop on this light page. Same height and colour as the scrolled header. */}
      <div aria-hidden="true" className="h-[72px] bg-rc-cream" />

      <div className="rc-light">
        <section aria-labelledby="apply-heading" className="pb-8 pt-14 md:pb-10 md:pt-20">
          <Container>
            <div className="mx-auto max-w-[760px] text-center">
              <p className="mb-5 text-xs font-mono font-medium uppercase tracking-[0.2em] text-rc-gold">{hero.eyebrow}</p>
              <h1 id="apply-heading" className="font-math mb-6 text-4xl font-normal leading-[1.1] text-rc-ink md:text-[52px]">
                {hero.headline}
              </h1>
              <p className="text-lg font-light leading-relaxed text-rc-body">{hero.underline}</p>
            </div>
          </Container>
        </section>

        <section id="apply" aria-label="Application form" className="scroll-mt-24 pb-20 md:pb-28">
          <Container>
            <div className="mx-auto max-w-[760px]">
              <RecaptchaGate>
                <ApplyForm />
              </RecaptchaGate>
              <p className="mt-8 border-l-2 border-rc-amber pl-4 text-[13px] leading-relaxed text-rc-body">{hero.note}</p>
            </div>
          </Container>
        </section>
      </div>
    </>
  );
}

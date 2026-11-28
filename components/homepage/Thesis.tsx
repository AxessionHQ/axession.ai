import Image from "next/image";
import Container from "@/components/site/Container";
import { thesis } from "@/content/home";

/**
 * Thesis (task 12, replaces Vision): the problem in one heading and one paragraph. The illustrative warehouse photo is
 * the section background (task 13). A dark gradient sits behind the text so it stays readable, with a light amber wash
 * over the image.
 */
export default function Thesis() {
  return (
    <section
      id="thesis"
      aria-labelledby="thesis-heading"
      className="relative isolate scroll-mt-24 overflow-hidden bg-rc-cream py-20 md:py-28"
    >
      <Image
        src="/images/backgrounds/warehouse-busy.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      {/* Dark scrim, strongest behind the text column on the left, lighter toward the right. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(var(--rc-cream)/0.95)_0%,rgb(var(--rc-cream)/0.9)_50%,rgb(var(--rc-cream)/0.85)_100%)]"
      />
      {/* Amber wash over the whole image, for the brand tint. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-rc-amber/15 mix-blend-soft-light" />

      <Container wide>
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-16">
          <h2
            id="thesis-heading"
            className="font-math max-w-[22ch] text-[34px] font-normal leading-[1.12] text-rc-ink md:text-[52px]"
          >
            {thesis.heading}
          </h2>
          <p className="max-w-[52ch] text-lg font-light leading-relaxed text-rc-body md:text-[21px] lg:pt-2">{thesis.body}</p>
        </div>
      </Container>
    </section>
  );
}

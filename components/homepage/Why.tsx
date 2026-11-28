import Image from "next/image";
import Container from "@/components/site/Container";
import { why } from "@/content/home";

/**
 * "Why Rancada" (task 12; light band in task 13). Four differentiators, each with a spot illustration
 * (task 12 §8, public/images/why/). The art is flat, so it sits in engineering-style "figure plates"
 * (dot grid, crop marks, mono figure labels, hairline cells) to match the technical tone of the rest of the site.
 */
function CropMarks() {
  const base = "pointer-events-none absolute h-3 w-3 border-[rgb(var(--rc-on-light-amber))]";
  return (
    <>
      <span aria-hidden className={`${base} left-3 top-3 border-l border-t`} />
      <span aria-hidden className={`${base} right-3 top-3 border-r border-t`} />
      <span aria-hidden className={`${base} bottom-3 left-3 border-b border-l`} />
      <span aria-hidden className={`${base} bottom-3 right-3 border-b border-r`} />
    </>
  );
}

export default function Why() {
  return (
    <section
      id="why"
      aria-labelledby="why-heading"
      className="scroll-mt-24 bg-[rgb(var(--rc-on-light-sand))] py-24 md:py-32"
    >
      <Container wide>
        <div className="mb-14 md:mb-16">
          <div>
            <p className="mb-6 font-mono font-medium uppercase tracking-[0.2em] text-[rgb(var(--rc-on-light-accent))]">
              {why.eyebrow}
            </p>
            <h2
              id="why-heading"
              className="font-math max-w-[24ch] text-[30px] font-normal leading-[1.15] text-[rgb(var(--rc-on-light-ink))] md:text-[40px]"
            >
              {why.heading}
            </h2>
          </div>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-2xl border border-[rgb(var(--rc-on-light-rule))] bg-[rgb(var(--rc-on-light-rule))] sm:grid-cols-2 xl:grid-cols-4">
          {why.items.map((item) => (
            <li key={item.title} className="flex flex-col bg-[rgb(var(--rc-on-light-card))]">
              <div
                className="relative border-b border-[rgb(var(--rc-on-light-rule))] bg-[rgb(var(--rc-on-light-bg))] px-6 pb-4 pt-10"
                style={{
                  backgroundImage: "radial-gradient(rgb(var(--rc-on-light-rule)) 1px, transparent 1px)",
                  backgroundSize: "16px 16px",
                }}
              >
                <CropMarks />
                <Image
                  src={item.image}
                  alt=""
                  width={1200}
                  height={900}
                  sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 90vw"
                  className="mx-auto h-auto w-full max-w-[320px]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <p className="text-[18px] font-medium leading-snug text-[rgb(var(--rc-on-light-ink))]">{item.title}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-[rgb(var(--rc-on-light-body))]">{item.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

import Link from "next/link";
import Container from "@/components/site/Container";
import Icon, { type IconName } from "@/components/site/Icon";
import { sectors } from "@/content/home";

/**
 * Where we work (task 14 §3.4, "open door, narrow spotlight", decided 2026-11-28): two spotlight sector cards
 * (hospitality, warehouse & logistics), plus an open list of other use cases we're willing to work on but aren't
 * actively marketing yet. The open-form link keeps the door open without claiming work we haven't done.
 * Light theme (2026-11-28), on the same `rc-on-light-*` tokens as Why.tsx, so the two light bands read as one pair
 * against the otherwise dark site.
 */
export default function Sectors() {
  return (
    <section
      id="sectors"
      aria-labelledby="sectors-heading"
      className="scroll-mt-24 bg-[rgb(var(--rc-on-light-sand-deep))] py-24 md:py-32"
    >
      <Container wide>
        <p className="mb-6 font-mono font-medium uppercase tracking-[0.2em] text-[rgb(var(--rc-on-light-accent))]">
          {sectors.eyebrow}
        </p>
        <h2
          id="sectors-heading"
          className="font-math max-w-[24ch] text-[30px] font-normal leading-[1.15] text-[rgb(var(--rc-on-light-ink))] md:text-[40px]"
        >
          {sectors.heading}
        </h2>

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {sectors.spotlight.map((card) => (
            <li key={card.title}>
              <Link
                href={card.href}
                className="flex h-full flex-col rounded-[6px] border border-[rgb(var(--rc-on-light-rule))] bg-[rgb(var(--rc-on-light-card))] p-7 transition-colors duration-300 hover:border-[rgb(var(--rc-on-light-accent))]"
              >
                <Icon name={card.icon as IconName} size={32} className="text-[rgb(var(--rc-on-light-accent))]" />
                <p className="font-math mt-5 text-[22px] font-normal leading-tight text-[rgb(var(--rc-on-light-ink))]">
                  {card.title}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[rgb(var(--rc-on-light-body))]">{card.line}</p>
                <p className="mt-5 font-mono text-[12px] uppercase tracking-[0.14em] text-[rgb(var(--rc-on-light-body))]">
                  {card.examples}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 border-t border-[rgb(var(--rc-on-light-rule))] pt-10">
          <p className="mb-4 text-xs font-mono font-medium uppercase tracking-[0.18em] text-[rgb(var(--rc-on-light-body))]">
            Open to other use cases
          </p>
          <ul className="flex flex-wrap gap-3">
            {sectors.otherUseCases.map((item) => (
              <li
                key={item}
                className="rounded-full border border-[rgb(var(--rc-on-light-rule))] px-4 py-1.5 text-[14px] text-[rgb(var(--rc-on-light-body))]"
              >
                {item}
              </li>
            ))}
          </ul>
          <a
            href={sectors.otherHref}
            className="mt-5 inline-flex min-h-[44px] items-center text-[15px] font-medium text-[rgb(var(--rc-on-light-accent))] underline-offset-4 hover:underline"
          >
            {sectors.otherLine} →
          </a>
        </div>
      </Container>
    </section>
  );
}

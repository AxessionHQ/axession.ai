import Link from "next/link";
import Container from "@/components/site/Container";
import { operators } from "@/content/home";

/** Partner with us (task 14 §3.6): hotels, warehouses and training centres, not only "warehouse or plant". */
export default function OperatorsBand() {
  return (
    <section id="operators" aria-labelledby="operators-heading" className="rc-night relative isolate scroll-mt-24 overflow-hidden bg-[rgb(var(--rc-band))] py-20 md:py-28">
      {/* Soft amber glow from the right, so the band reads as lighter than the contact section below it. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_50%,rgb(var(--rc-amber)/0.14),transparent_60%)]" />
      <Container wide>
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <p className="mb-5 text-xs font-mono font-medium uppercase tracking-[0.2em] text-rc-glow">{operators.eyebrow}</p>
            <h2
              id="operators-heading"
              className="font-math text-[30px] font-normal leading-[1.15] text-rc-paper md:text-[40px]"
            >
              {operators.heading}
            </h2>
          </div>
          <div>
            <p className="mb-8 text-lg font-light leading-relaxed text-rc-paper/85">{operators.line}</p>
            <div className="flex flex-wrap items-center gap-3">
              {/* Plain anchor on purpose: a native hash change fires "hashchange", which scrolls to the form. */}
              <a
                href={operators.formHref}
                className="inline-flex min-h-[44px] items-center rounded-full border border-rc-glow px-5 text-[15px] font-medium text-rc-glow transition-colors duration-300 hover:bg-rc-glow/10"
              >
                Become a partner site →
              </a>
              {operators.siteLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-rc-paper/40 px-5 text-[14px] text-rc-paper/85 transition-colors duration-300 hover:border-rc-paper/70"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

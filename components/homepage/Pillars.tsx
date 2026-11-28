import type { CSSProperties } from "react";
import Container from "@/components/site/Container";
import { cn } from "@/components/site/cn";
import { pillars } from "@/content/home";
import CapabilityFigure from "@/components/visuals/CapabilityFigure";
import type { FigureKind } from "@/components/visuals/CapabilityFigure";
import DrawOnView from "@/components/visuals/DrawOnView";

/**
 * What we do (task 12 §9's dark-canvas style, extended to four capabilities in task 14 §3.3: Capture, Simulate,
 * Train, Supervise — generic across sectors, not logistics-only). A pipeline rail joins the numbered nodes on
 * large screens; below that the cards stack with a vertical rail. Figures and rail draw on when the section
 * scrolls into view. Status chips, "Also available" extras and card links are removed for now (2026-11-28); the
 * data (`item.status`, `item.extras`, `item.href`) stays in content/home.ts so they're easy to bring back.
 */
export default function Pillars() {
  const last = pillars.items.length - 1;
  return (
    <section
      id="capabilities"
      aria-labelledby="pillars-heading"
      className="scroll-mt-24 bg-rc-cream bg-ledger py-24 md:py-32"
    >
      <Container wide>
        <p className="mb-6 font-mono font-medium uppercase tracking-[0.2em] text-[rgb(var(--rc-glow))]">
          {pillars.eyebrow}
        </p>
        <h2
          id="pillars-heading"
          className="font-math max-w-[24ch] text-[30px] font-normal leading-[1.15] text-[rgb(var(--rc-ink))] md:text-[40px]"
        >
          {pillars.heading}
        </h2>
        <p className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-[rgb(var(--rc-body))]">{pillars.sub}</p>

        <DrawOnView className="mt-14 md:mt-16">
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.items.map((item, i) => (
              <li key={item.title} className="relative flex flex-col">
                <div className={cn("flex items-center", i < last && "lg:-mr-6")}>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgb(var(--rc-amber-text))] font-mono text-xs text-[rgb(var(--rc-amber-text))]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {i < last && (
                    <span
                      aria-hidden="true"
                      style={{ "--i": i } as CSSProperties}
                      className="rc-rail ml-3 hidden h-px flex-1 bg-[rgb(var(--rc-amber))] lg:block"
                    />
                  )}
                </div>
                <div className="mt-6 flex flex-1 flex-col">
                  <div className="flex flex-1 flex-col rounded-[6px] border border-[rgb(var(--rc-night-line))] bg-rc-card p-6 md:p-7">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[rgb(var(--rc-night-line))] bg-rc-night p-4">
                      <CapabilityFigure kind={item.figure as FigureKind} />
                    </div>
                    <h3 className="font-math mt-6 text-[24px] font-normal leading-tight text-[rgb(var(--rc-ink))]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[rgb(var(--rc-body))]">{item.line}</p>
                  </div>
                </div>
                {i < last && (
                  <span
                    aria-hidden="true"
                    style={{ "--i": i } as CSSProperties}
                    className="rc-rail-v absolute -bottom-6 left-[15px] h-6 w-px bg-[rgb(var(--rc-amber))] lg:hidden"
                  />
                )}
              </li>
            ))}
          </ol>
        </DrawOnView>
      </Container>
    </section>
  );
}

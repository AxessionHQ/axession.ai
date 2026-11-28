import Image from "next/image";
import Container from "@/components/site/Container";
import { cn } from "@/components/site/cn";
import { horizons, STATUS_LABEL, type Status } from "@/content/home";

/**
 * Now / Next / Future (task 11), one section each in the Vision statement's style: a large sentence, the horizon and
 * status as the honesty guardrail, and a visual on alternating sides. Tones alternate sand / cream after Vision.
 */
const chipTone: Record<Status, string> = {
  available: "text-rc-closed border-rc-closed",
  pilot: "text-rc-amber-text border-rc-amber",
  partnering: "text-rc-amber-text border-rc-amber",
};

// Interim visuals until purpose-made art exists (see task 11 "Images"). "Now" uses the real product card, not art.
const visuals: Record<string, React.ReactNode> = {
  Now: (
    <Image
      src="/images/backgrounds/worker-capture.webp"
      alt=""
      width={1689}
      height={1443}
      sizes="(min-width: 1024px) 45vw, 90vw"
      className="mx-auto h-auto w-full max-w-[600px] drop-shadow-[0_0_36px_rgb(var(--rc-amber)/0.22)]"
    />
  ),
  Next: (
    <Image
      src="/images/backgrounds/dock-capture.webp"
      alt=""
      width={1833}
      height={1449}
      sizes="(min-width: 1024px) 45vw, 90vw"
      className="mx-auto h-auto w-full max-w-[560px] drop-shadow-[0_0_36px_rgb(var(--rc-amber)/0.22)]"
    />
  ),
  Future: (
    <Image
      src="/images/backgrounds/robot-arm-styled.png"
      alt=""
      width={702}
      height={1008}
      sizes="(min-width: 1024px) 40vw, 80vw"
      // The PNG has 25 transparent rows (2.48%) under the base; shift them below the edge so the base plate touches it.
      className="mx-auto block h-auto w-[80%] max-w-[420px] translate-y-[2.48%] drop-shadow-[0_0_40px_rgb(var(--rc-amber)/0.3)] lg:h-full lg:w-auto lg:max-w-none"
    />
  ),
};

export default function Horizons() {
  return (
    <>
      <section className="rc-night bg-rc-night py-20 md:py-24">
        <Container>
          <div className="mx-auto max-w-[760px] text-center">
            <h2 className="font-math mb-6 text-[30px] font-normal leading-[1.15] text-rc-paper md:text-[40px]">
              {horizons.heading}
            </h2>
            <p className="text-lg font-light leading-relaxed text-rc-paper/85">{horizons.sub}</p>
          </div>
        </Container>
      </section>
      {/* Now / Next / Future tiles hidden for now (2026-11-28); the data and rendering stay below so they're easy
          to bring back. */}
      {false && horizons.tiles.map((tile, i) => {
        const flip = i % 2 === 1;
        // Future: the robot arm is large and stands on the section's bottom edge. The text column keeps the same
        // padding and layout as the other sections; the arm is positioned against the section, not the column.
        const grounded = tile.label === "Future";
        return (
          <section
            key={tile.title}
            id={`horizon-${tile.label.toLowerCase()}`}
            aria-labelledby={`horizon-${tile.label.toLowerCase()}-heading`}
            className={cn(
              "scroll-mt-24 py-24 md:py-32",
              grounded && "relative overflow-hidden lg:flex lg:min-h-[780px] lg:items-center",
              i % 2 === 0 ? "bg-rc-sand" : "bg-rc-cream"
            )}
          >
            <Container wide>
              <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                <div className={cn(flip && "lg:order-2")}>
                  <p className="mb-6 text-xs font-mono font-medium uppercase tracking-[0.2em] text-rc-gold">
                    {tile.label} · {tile.title}
                  </p>
                  <h2
                    id={`horizon-${tile.label.toLowerCase()}-heading`}
                    className="font-math mb-8 max-w-[24ch] text-[30px] font-normal leading-[1.15] text-rc-ink md:text-[40px]"
                  >
                    {tile.line}
                  </h2>
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs font-medium",
                      chipTone[tile.status]
                    )}
                  >
                    {STATUS_LABEL[tile.status]}
                  </span>
                </div>

                <div
                  className={cn(
                    flip && "lg:order-1",
                    // Phones: in flow under the text, pulled down through the bottom padding to the edge.
                    // Desktop: out of the grid, anchored to the section's bottom-right, 94% of its height.
                    grounded && "-mb-24 md:-mb-32 lg:absolute lg:bottom-0 lg:right-[6%] lg:mb-0 lg:h-[82%] xl:h-[94%]"
                  )}
                >
                  {visuals[tile.label]}
                </div>
              </div>
            </Container>
          </section>
        );
      })}
    </>
  );
}

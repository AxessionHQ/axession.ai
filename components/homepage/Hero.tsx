import Image from "next/image";
import Button from "@/components/site/Button";
import Container from "@/components/site/Container";
import { hero } from "@/content/home";

/** Homepage hero: centred copy over the warehouse artwork. Server-rendered, so every word is in the HTML. */
export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex h-screen supports-[height:100svh]:h-[100svh] items-center overflow-hidden pb-16 pt-28 md:pb-20 md:pt-32"
    >
      {/* Background loop (task 13, D3): muted, looping, decorative. Reduced-motion users get the still poster instead. */}
      <video
        aria-hidden="true"
        tabIndex={-1}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/videos/20591260-poster.jpg"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.55] motion-reduce:hidden"
      >
        <source src="/videos/20591260-sd_426_240_30fps.mp4" type="video/mp4" />
      </video>
      <Image
        src="/videos/20591260-poster.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 hidden object-cover opacity-[0.55] motion-reduce:block"
      />
      {/* Cream fade, strongest at the centre, so the dark ink stays readable over the centred copy. */}
      {/* Spotlight: a warm orange pool behind the headline (CSS, no library). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-10%] -z-10 h-[620px] w-[min(1000px,140vw)] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgb(var(--rc-amber)/0.28)_0%,transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(var(--rc-cream)/0.9)_0%,rgb(var(--rc-cream)/0.55)_55%,rgb(var(--rc-cream)/0.2)_100%)]"
      />

      <Container wide>
        <div className="mx-auto max-w-[860px] text-center">
          <p className="mb-6 text-xs font-mono font-medium uppercase tracking-[0.2em] text-rc-gold">{hero.eyebrow}</p>
          <h1 className="font-math mb-7 text-[54px] font-normal leading-[1.06] text-rc-ink sm:text-[52px] md:text-[56px] lg:text-[64px]">
            {hero.headline}
          </h1>
          <p className="mx-auto mb-9 max-w-[640px] text-lg font-light text-rc-body md:text-[19px]">{hero.underline}</p>

          {/* Phones: buttons stack full-width and centred. From sm up: one centred row. */}
          <div className="mx-auto flex w-full max-w-[360px] flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:justify-center">
            <Button size="lg" href={hero.primaryCta.href} arrow className="w-full sm:w-auto">
              {hero.primaryCta.label}
            </Button>
            <Button variant="secondary" size="lg" href={hero.secondaryCta.href} className="w-full sm:w-auto">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

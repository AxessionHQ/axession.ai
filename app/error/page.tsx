import type { Metadata } from "next";
import Button from "@/components/site/Button";
import Container from "@/components/site/Container";

export const metadata: Metadata = {
  title: "Something went wrong",
  description: "Something went wrong on this page. Go back to the Rancada homepage or request a free freight audit.",
  robots: { index: false, follow: true },
};

// The /error route (technical-specs/54 task 07). Restyled to the site; there is no separate error boundary.
export default function ErrorPage() {
  return (
    <section className="bg-ledger bg-rc-cream pb-24 pt-44 md:pb-32">
      <Container>
        <div className="max-w-[640px]">
          <p className="mb-5 text-xs font-mono font-medium uppercase tracking-[0.2em] text-rc-gold">Error</p>
          <h1 className="font-math mb-6 text-4xl font-normal leading-[1.1] text-rc-gold md:text-[48px]">
            Something went wrong
          </h1>
          <p className="mb-10 text-lg font-light leading-relaxed text-rc-body">
            This page didn&apos;t load as expected. Try again from the homepage. If the problem continues, request a free
            audit and we&apos;ll reply within one business day.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/" size="lg" variant="secondary">
              Back to the homepage
            </Button>
            <Button href="/#contact" size="lg" arrow>
              Request a free audit
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

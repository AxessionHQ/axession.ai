import type { Metadata } from "next";
import Button from "@/components/site/Button";
import Container from "@/components/site/Container";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn't exist. Go back to the Axession homepage or get in touch.",
  robots: { index: false, follow: true },
};

// Shown for any URL that doesn't match a page. The header and footer come from the layout.
export default function NotFound() {
  return (
    <section className="bg-ledger bg-rc-cream pb-24 pt-44 md:pb-32">
      <Container>
        <div className="max-w-[640px]">
          <p className="mb-5 text-xs font-mono font-medium uppercase tracking-[0.2em] text-rc-gold">404</p>
          <h1 className="font-math mb-6 text-4xl font-normal leading-[1.1] text-rc-gold md:text-[48px]">
            This page can&apos;t be found
          </h1>
          <p className="mb-10 text-lg font-light leading-relaxed text-rc-body">
            The link may be out of date, or the page may have moved. You can start again from the homepage, or tell us
            what your robots should learn.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/" size="lg" variant="secondary">
              Back to the homepage
            </Button>
            <Button href="/#contact" size="lg" arrow>
              Talk to us
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

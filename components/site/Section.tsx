import type { ReactNode } from "react";
import Container from "./Container";
import { cn } from "./cn";

/**
 * A homepage section: eyebrow, H2, and a lead paragraph that is the section's direct answer (doc 44 §2.1).
 * Tones follow technical-specs/54 design §4.1. `night` adds the `rc-night` class so focus rings stay visible.
 */
type Tone = "cream" | "sand" | "night";

type Props = {
  id?: string;
  tone?: Tone;
  eyebrow?: string;
  heading: string;
  lead?: string;
  children?: ReactNode;
  className?: string;
  /** Less vertical padding, for sections that should take up less of the page. */
  tight?: boolean;
};

const sectionTone: Record<Tone, string> = {
  cream: "bg-rc-cream text-rc-body",
  sand: "bg-rc-sand text-rc-body",
  night: "rc-night bg-rc-night text-rc-paper",
};

const eyebrowTone: Record<Tone, string> = {
  cream: "text-rc-gold",
  sand: "text-rc-gold",
  night: "text-rc-glow",
};

const headingTone: Record<Tone, string> = {
  cream: "text-rc-gold",
  sand: "text-rc-gold",
  night: "text-rc-paper",
};

const leadTone: Record<Tone, string> = {
  cream: "text-rc-body",
  sand: "text-rc-body",
  night: "text-rc-paper/85",
};

export default function Section({ id, tone = "cream", eyebrow, heading, lead, children, className, tight = false }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-heading` : undefined}
      className={cn(
        "scroll-mt-24",
        tight ? "py-16 md:py-20" : "py-24 md:py-32",
        sectionTone[tone],
        tone === "cream" && "border-t border-rc-rule",
        className
      )}
    >
      <Container>
        {eyebrow && <p className={cn("mb-5 text-xs font-mono font-medium uppercase tracking-[0.2em]", eyebrowTone[tone])}>{eyebrow}</p>}
        <h2
          id={id ? `${id}-heading` : undefined}
          className={cn("font-math mb-6 text-4xl font-normal leading-[1.1] md:text-[44px]", headingTone[tone])}
        >
          {heading}
        </h2>
        {lead && <p className={cn("mb-12 max-w-[760px] text-lg font-light leading-relaxed", leadTone[tone])}>{lead}</p>}
        {children}
      </Container>
    </section>
  );
}

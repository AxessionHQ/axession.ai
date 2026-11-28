import FaqItem from "@/components/site/FaqItem";
import Section from "@/components/site/Section";
import { faq } from "@/content/home";

/**
 * Design §3.12: all 8 questions on the homepage. The same array feeds the FAQPage structured data (lib/schema.ts),
 * so the page and the markup carry identical text. `items` lets a sub-page show a subset (e.g. /warehouses).
 */
export default function Faq({ items = faq }: { items?: typeof faq }) {
  return (
    <Section id="faq" tone="cream" eyebrow="FAQ" heading="Frequently asked questions">
      <div className="mx-auto max-w-[860px] border-t border-rc-rule">
        {items.map((item, i) => (
          <FaqItem key={item.question} question={item.question} defaultOpen={i === 0}>
            <p>{item.answer}</p>
          </FaqItem>
        ))}
      </div>
    </Section>
  );
}

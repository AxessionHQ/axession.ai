import { cn } from "@/components/site/cn";

/**
 * Keyword ticker under the hero. Decorative: the same words are in the page text, so it is hidden from
 * assistive tech. The animation is CSS (.rc-marquee in styles/index.css) and stops for reduced-motion users.
 */
// Previous (replaced 2026-11-30, hybrid positioning): const WORDS = ["Capture", "Simulate", "Train", "Supervise", "Hospitality", "Warehouses", "Logistics"];
const WORDS = ["Demonstrate", "Simulate", "Evaluate", "Operate", "Hospitality", "Warehouses", "Logistics"];

export default function KeywordBand({ className }: { className?: string }) {
  const row = WORDS.map((w) => (
    <span key={w} className="flex shrink-0 items-center gap-10 pr-10">
      <span>{w}</span>
      <span aria-hidden="true" className="text-rc-amber">
        ◆
      </span>
    </span>
  ));
  return (
    <div aria-hidden="true" className={cn("overflow-hidden border-y border-rc-rule bg-rc-sand py-4", className)}>
      <div className="rc-marquee flex w-max whitespace-nowrap font-mono text-[13px] uppercase tracking-[0.2em] text-rc-amber-text">
        {row}
        {row}
      </div>
    </div>
  );
}

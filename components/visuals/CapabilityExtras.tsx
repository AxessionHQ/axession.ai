import { cn } from "@/components/site/cn";

/**
 * "Also available" list (task 12 §9.3): smaller items under a capability, each tagged "Exploring" so the page never
 * claims a service we haven't run yet. Used on the homepage Capabilities cards and on /partners.
 */
export default function CapabilityExtras({ items, className }: { items: string[]; className?: string }) {
  if (items.length === 0) return null;
  return (
    <div className={cn("mt-6 border-t border-[rgb(var(--rc-night-line))] pt-5", className)}>
      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[rgb(var(--rc-muted))]">Also available</p>
      <ul className="space-y-3">
        {items.map((text) => (
          <li key={text} className="flex gap-3 text-[14px] leading-relaxed text-[rgb(var(--rc-body))]">
            <span aria-hidden="true" className="font-mono text-[rgb(var(--rc-amber-text))]">
              +
            </span>
            <span>
              {text}
              <span className="ml-2 inline-block whitespace-nowrap rounded-full border border-[rgb(var(--rc-paper)/0.4)] px-2 py-px align-middle font-mono text-[10px] uppercase tracking-[0.14em] text-[rgb(var(--rc-paper)/0.85)]">
                Exploring
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

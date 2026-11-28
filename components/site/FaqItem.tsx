import type { ReactNode } from "react";

/**
 * One FAQ entry on native <details>/<summary>, so answers are in the HTML without JavaScript.
 * The "+" rotates into "×" while open, using the open attribute on the parent.
 */
export default function FaqItem({
  question,
  children,
  defaultOpen = false,
}: {
  question: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details open={defaultOpen} className="group border-b border-rc-rule pb-5">
      <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-6 py-2.5 text-lg font-medium text-rc-ink [&::-webkit-details-marker]:hidden">
        <span>{question}</span>
        <span
          aria-hidden="true"
          className="mt-0.5 text-2xl leading-none text-rc-amber-text transition-transform duration-300 [details[open]_&]:rotate-45"
        >
          +
        </span>
      </summary>
      <div className="mt-4 max-w-[760px] leading-relaxed text-rc-body">{children}</div>
    </details>
  );
}

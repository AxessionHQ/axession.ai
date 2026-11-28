"use client";

import { sendGAEvent } from "@next/third-parties/google";
import type { ReactNode } from "react";

/**
 * An external link that sends one analytics event when clicked. The only client code in the footer, so the rest of the
 * footer can render on the server (technical-specs/54 task 09, performance).
 */
export default function TrackedLink({
  href,
  eventValue,
  className,
  children,
}: {
  href: string;
  eventValue: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={className}
      onClick={() => sendGAEvent("event", "button_click", { value: eventValue })}
    >
      {children}
    </a>
  );
}

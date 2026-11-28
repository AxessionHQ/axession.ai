import type { ReactNode } from "react";
import { cn } from "./cn";

/**
 * Page container with a 16px-minimum side gutter on phones. Sections use the "content" width (1200px). Pass `wide` for
 * the hero, which uses the "page" width shared with the header.
 */
export default function Container({
  children,
  className,
  wide = false,
}: {
  children: ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return <div className={cn("mx-auto w-full px-gutter", wide ? "max-w-page" : "max-w-content", className)}>{children}</div>;
}

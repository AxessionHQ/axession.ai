import Link from "next/link";
import type { ReactNode, ButtonHTMLAttributes } from "react";
import { cn } from "./cn";

/**
 * Site button. Renders a Next.js <Link> when `href` is given, otherwise a <button>.
 * Variants and sizes come from technical-specs/54 design §4.4. Min height 44px keeps touch targets usable.
 */
type Variant = "primary" | "secondary" | "onDark";
type Size = "md" | "lg";

type Props = {
  variant?: Variant;
  size?: Size;
  href?: string;
  className?: string;
  children: ReactNode;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  disabled?: boolean;
  /** Renders the trailing arrow as decoration (hidden from assistive tech). */
  arrow?: boolean;
  /** Client-side handler, e.g. analytics. Only works where the button is rendered by a client component. */
  onClick?: React.MouseEventHandler<HTMLElement>;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-sm font-medium transition-colors duration-300 disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-rc-amber text-rc-night hover:bg-rc-amber-text",
  secondary: "border border-rc-rule bg-rc-cream text-rc-gold hover:border-rc-amber",
  onDark: "bg-rc-paper text-rc-night hover:bg-white",
};

const sizes: Record<Size, string> = {
  md: "min-h-[44px] px-5 text-[15px]",
  lg: "min-h-[52px] px-6 text-[15px]",
};

export default function Button({
  variant = "primary",
  size = "md",
  href,
  className,
  children,
  type = "button",
  disabled,
  arrow = false,
  onClick,
}: Props) {
  const classes = cn(base, variants[variant], sizes[size], className);
  const content = (
    <>
      {children}
      {arrow && (
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={cn("group", classes)}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} onClick={onClick} className={cn("group", classes)}>
      {content}
    </button>
  );
}

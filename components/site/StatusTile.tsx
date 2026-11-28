import Link from "next/link";
import Icon from "./Icon";
import type { IconName } from "./Icon";
import { cn } from "./cn";
import { STATUS_LABEL } from "@/content/home";
import type { Status } from "@/content/home";

/**
 * A tile for "What we automate" (V3, design §3.3, §5): icon, title, line, and a status chip that keeps claims
 * honest about what's available today versus what's a pilot or a partnership. The whole tile is a link when `href`
 * is given (focus ring stays visible, from the global `:focus-visible` rule).
 */
export type StatusTileProps = {
  icon: IconName;
  title: string;
  line: string;
  status: Status;
  href?: string;
  className?: string;
};

const chipTone: Record<Status, string> = {
  available: "text-rc-closed border-rc-closed",
  pilot: "text-rc-amber-text border-rc-amber",
  partnering: "text-rc-amber-text border-rc-amber",
};

export default function StatusTile({ icon, title, line, status, href, className }: StatusTileProps) {
  const content = (
    <>
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rc-sand text-rc-amber-text">
        <Icon name={icon} size={24} />
      </span>
      <p className="mt-5 text-[17px] font-medium text-rc-ink">{title}</p>
      <p className="mt-1 text-[14px] leading-relaxed text-rc-body">{line}</p>
      <span
        className={cn(
          "mt-4 inline-flex w-fit items-center rounded-full border px-3 py-1 text-xs font-medium",
          chipTone[status]
        )}
      >
        {STATUS_LABEL[status]}
      </span>
    </>
  );

  const tileClass = cn(
    "flex h-full flex-col rounded-[6px] border border-rc-rule bg-rc-card p-6",
    href && "transition-colors duration-300 hover:border-rc-amber",
    className
  );

  if (href) {
    return (
      <Link href={href} className={tileClass}>
        {content}
      </Link>
    );
  }

  return <div className={tileClass}>{content}</div>;
}

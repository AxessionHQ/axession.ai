import type { ReactNode } from "react";
import { cn } from "./cn";

/** Warm card used by the product visuals and tiles: hairline rule border, 6px radius, soft shadow. */
export default function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-[6px] border border-rc-rule bg-rc-card rc-card-shadow",
        className
      )}
    >
      {children}
    </div>
  );
}

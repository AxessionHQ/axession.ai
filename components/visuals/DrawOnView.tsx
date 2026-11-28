"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/components/site/cn";

/**
 * Arms the draw-on animation once JavaScript runs (`data-draw="ready"`), then marks the wrapper `is-drawn` the first
 * time it scrolls into view. Without JS, or under reduced motion, everything is shown at once (see styles/index.css).
 */
export default function DrawOnView({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    setArmed(true);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-draw={armed ? "ready" : undefined} className={cn(className, drawn && "is-drawn")}>
      {children}
    </div>
  );
}

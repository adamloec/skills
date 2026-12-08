"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { cn } from "../utils";

/**
 * The part of a page that stays in reach while it scrolls: its tabs, filters and search.
 *
 * Sticks to the top of the scroll region, or under a condensed header's bar (`--pin-top`), only as
 * wide as the column. Its fill runs 24px past the column so no card edge shares its edge. Content
 * scrolling under it fades out across the gap below. Where it ends becomes `--pin-under` on its
 * parent, for a `DataTableHeader pinned` beneath it.
 *
 * Render it directly in the page root, which is laid out with `gap-5`.
 */
export function PageControls({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    const parent = element?.parentElement;
    if (!element || !parent) return;
    const publish = () => parent.style.setProperty("--pin-under", `calc(var(--pin-top, 0px) + ${element.offsetHeight}px)`);
    publish();
    const resize = new ResizeObserver(publish);
    resize.observe(element);
    return () => {
      resize.disconnect();
      parent.style.removeProperty("--pin-under");
    };
  }, []);

  return (
    <div
      ref={ref}
      data-slot="page-controls"
      className={cn("sticky top-[var(--pin-top,0px)] z-20 -mx-6 -mt-3 flex flex-col gap-3 bg-background px-6 pt-3", className)}
    >
      {children}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-full h-5 bg-linear-to-b from-background to-transparent transition-opacity duration-base in-data-table-pinned:opacity-0"
      />
    </div>
  );
}

import { Fragment, type ReactNode } from "react";
import { cn } from "../utils";

/** Facts about one thing, read as a line separated by dots. Empty items are dropped. */
export function MetaLine({ items, className }: { items: ReactNode[]; className?: string }) {
  const shown = items.filter((item) => item != null && item !== false && item !== "");
  return (
    <div data-slot="meta-line" className={cn("flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-muted-foreground", className)}>
      {shown.map((item, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <span aria-hidden className="text-muted-foreground/40">
              ·
            </span>
          )}
          {item}
        </Fragment>
      ))}
    </div>
  );
}

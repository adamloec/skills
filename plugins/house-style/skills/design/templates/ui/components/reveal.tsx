"use client";

import { useState, type ReactNode } from "react";
import { cn } from "../utils";

/** Props for {@link Reveal}. */
export interface RevealProps {
  /** Whether the block is shown. */
  open: boolean;
  /** Lands inside the clipped box, so padding here collapses with the content. */
  className?: string;
  children: ReactNode;
}

/**
 * A block that enters by growing to its height and fading in, and leaves the same way.
 *
 * The one way content comes and goes while someone watches, so nothing below it jumps. Closed
 * content stays mounted and inert, and keeps showing what it showed last while it collapses. A
 * closed `Reveal` still takes a slot in a parent's `gap`, so put spacing on `className`.
 */
export function Reveal({ open, className, children }: RevealProps) {
  const [shown, setShown] = useState(children);
  if (open && shown !== children) setShown(children);

  return (
    <div
      data-slot="reveal"
      data-state={open ? "open" : "closed"}
      inert={!open}
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-base",
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
      )}
    >
      <div className="min-h-0 overflow-clip">
        <div className={className}>{open ? children : shown}</div>
      </div>
    </div>
  );
}

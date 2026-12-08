import type { ReactNode } from "react";
import { cn } from "../utils";

/** The uppercase section label above a block. Place it with `mb-2.5`. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      data-slot="eyebrow"
      className={cn("text-[11px] font-semibold tracking-wider text-muted-foreground/60 uppercase", className)}
    >
      {children}
    </div>
  );
}

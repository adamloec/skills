import type { ReactNode } from "react";
import { cn } from "../utils";
import { AnimatedNumber } from "./animated-number";

/** The period-over-period pill in a tile's corner. */
export interface StatTileDelta {
  /** Already formatted: "+12", "−4s". */
  text: string;
  /** Whether the change is an improvement. Meaning decides, not direction: a falling error rate is good. */
  good: boolean;
}

/** Props for {@link StatTile}. */
export interface StatTileProps {
  /** Metric name, above the value. */
  label: string;
  /** A number counts to itself; anything else shows as given. */
  value: ReactNode;
  delta?: StatTileDelta;
  /** A quiet line at the foot of the tile. */
  sub?: ReactNode;
  /** Between the value and `sub`: a meter, a live line. */
  children?: ReactNode;
  className?: string;
}

/** A card showing one headline metric, with an optional change pill and supporting row. */
export function StatTile({ label, value, delta, sub, children, className }: StatTileProps) {
  return (
    <div data-slot="stat-tile" className={cn("rounded-xl border border-border/60 bg-card p-4", className)}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[12.5px] font-medium text-muted-foreground">{label}</span>
        {delta && (
          <span
            className={cn(
              "rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold",
              delta.good ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive",
            )}
          >
            {delta.text}
          </span>
        )}
      </div>
      <div className="mt-3 font-mono text-2xl font-semibold tracking-tight">
        {typeof value === "number" ? <AnimatedNumber value={value} /> : value}
      </div>
      {children}
      {sub && <div className="mt-1.5 text-[11px] text-muted-foreground/70">{sub}</div>}
    </div>
  );
}

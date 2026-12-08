import { Fragment, type ReactNode } from "react";
import { cn } from "../utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";

/** One event in the strip. */
export interface SparkBar {
  /** Stable key: an event id, not an index. */
  key: string;
  /** Magnitude, scaled against the largest in the set. Null draws a fixed mid-height bar. */
  value: number | null;
  /** Fill class, usually the event's status dot. */
  className: string;
  /** Pulse the bar, for an event still in flight. */
  pulse?: boolean;
  /** Shown on hover. */
  tooltip?: ReactNode;
}

/**
 * An activity heartbeat: one bar per event, oldest to newest, height by magnitude, colour by
 * outcome. With no events it shows `emptyText` in a dashed well.
 */
export function Sparkbars({ bars, emptyText = "No activity yet.", className }: { bars: SparkBar[]; emptyText?: string; className?: string }) {
  if (bars.length === 0) {
    return (
      <div
        data-slot="sparkbars"
        className={cn(
          "flex h-16 items-center justify-center rounded-lg border border-dashed border-border/60 bg-background/40 text-[12px] text-muted-foreground",
          className,
        )}
      >
        {emptyText}
      </div>
    );
  }
  const max = Math.max(1, ...bars.map((b) => b.value ?? 0));
  return (
    <div
      data-slot="sparkbars"
      className={cn("flex h-16 items-end gap-[3px] rounded-lg border border-border/50 bg-background/40 px-3 py-2.5", className)}
    >
      {bars.map((b) => {
        const bar = (
          <span
            style={{ height: `${b.value != null ? Math.max(20, Math.round((b.value / max) * 100)) : 32}%` }}
            className={cn("w-[5px] shrink-0 rounded-sm", b.className, b.pulse && "animate-pulse")}
          />
        );
        return b.tooltip ? (
          <Tooltip key={b.key}>
            <TooltipTrigger asChild>{bar}</TooltipTrigger>
            <TooltipContent>{b.tooltip}</TooltipContent>
          </Tooltip>
        ) : (
          <Fragment key={b.key}>{bar}</Fragment>
        );
      })}
    </div>
  );
}

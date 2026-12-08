import type { CSSProperties } from "react";
import { cn } from "../utils";

/** One band of a stacked meter. */
export interface MeterSegment {
  /** This band's share, in the same units as the bar's `max`. */
  value: number;
  /** Fill class for this band, e.g. `"bg-brand-500"`. */
  className: string;
}

/** Props for {@link MeterBar}. */
export interface MeterBarProps {
  /** Single-fill amount. Ignored when `segments` is given. */
  value?: number;
  /** Denominator: 100 for a single fill, the segments' sum for stacked bands. */
  max?: number;
  /** Stacked bands, taking precedence over `value`. */
  segments?: MeterSegment[];
  /** Fill class for a single-fill bar. */
  fillClassName?: string;
  /** Class for the unfilled track. */
  trackClassName?: string;
  /** Lands on the track; pass a height to change the hairline bar. */
  className?: string;
}

/**
 * A horizontal proportion bar, single or stacked. Fills grow from empty when they first appear and
 * glide between values, so a polled bar settles rather than steps.
 */
export function MeterBar({ value = 0, max, segments, fillClassName = "bg-brand-500", trackClassName = "bg-accent", className }: MeterBarProps) {
  const denominator = segments ? (max ?? segments.reduce((sum, s) => sum + s.value, 0)) : (max ?? 100);
  const share = (v: number) => (denominator > 0 ? Math.min(100, Math.max(0, (v / denominator) * 100)) : 0);
  const bands = segments ?? [{ value, className: cn("rounded-full", fillClassName) }];

  return (
    <div data-slot="meter-bar" className={cn("flex h-1.5 w-full overflow-hidden rounded-full", trackClassName, className)}>
      {bands.map((band, i) => (
        <div
          key={i}
          className={cn("h-full w-(--meter-fill) transition-[width] duration-slow starting:w-0", band.className)}
          style={{ "--meter-fill": `${share(band.value)}%` } as CSSProperties}
        />
      ))}
    </div>
  );
}

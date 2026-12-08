import type { ReactNode } from "react";
import { cn } from "../utils";

/** What a count asks of a person: nothing, their attention, or patience while work runs. */
export const COUNT_PILL_TONES = {
  neutral: "border-border bg-accent/40 text-muted-foreground",
  warning: "border-warning/30 bg-warning/10 text-warning",
  info: "border-info/30 bg-info/10 text-info",
} as const;

/**
 * A monospaced count in a pill: header totals, "3 to review", section-strip counts.
 *
 * @param label - Words after the count, set in the body face.
 * @param tone - `warning` waits on the person, `info` is work in flight.
 */
export function CountPill({
  children,
  label,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  label?: string;
  tone?: keyof typeof COUNT_PILL_TONES;
  className?: string;
}) {
  return (
    <span
      data-slot="count-pill"
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[11px]",
        COUNT_PILL_TONES[tone],
        className,
      )}
    >
      <span className="font-mono tabular-nums">{children}</span>
      {label && <span className="text-[10.5px] font-medium">{label}</span>}
    </span>
  );
}

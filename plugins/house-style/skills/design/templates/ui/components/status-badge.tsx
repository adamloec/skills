"use client";

import { Loader2 } from "lucide-react";
import { cn } from "../utils";

/**
 * How one status renders. The taxonomy stays with the caller: a domain maps its own status union
 * to these with one `Record<Status, StatusStyle>`.
 */
export interface StatusStyle {
  /** What the status is called, in the app's vocabulary. */
  label: string;
  /** Fill class for the dot, e.g. `"bg-brand-500"`. */
  dot: string;
  /** Text class for the label in a row, e.g. `"text-muted-foreground"`. */
  text: string;
  /** A spinner in place of the dot, for a state still in flight. */
  spin?: boolean;
  /** Pulse the dot, for a state in flight that wants no spinner. */
  pulse?: boolean;
  /** Border, fill and text classes for the pill, e.g. `"border-warning/30 bg-warning/10 text-warning"`. */
  chip?: string;
}

/** The bare status dot, for rows too dense to carry a label. */
export function StatusDot({
  className,
  pulse = false,
}: {
  /** Fill class for the dot: a `StatusStyle`'s `dot`. */
  className: string;
  /** Animate the dot, marking a state still in flight. */
  pulse?: boolean;
}) {
  return (
    <span
      data-slot="status-dot"
      className={cn("size-[7px] shrink-0 rounded-full", pulse && "animate-pulse", className)}
    />
  );
}

/**
 * Dot (or spinner) and label for one status. A change of status fades the new one in.
 *
 * @param pill - A tinted chip with a hairline border, for a status alone in a header or beside a
 *   row's name. Uses the status's `chip` classes.
 */
export function StatusBadge({ status, pill = false, className }: { status: StatusStyle; pill?: boolean; className?: string }) {
  if (pill) {
    return (
      <span
        key={status.label}
        data-slot="status-badge"
        className={cn(
          "inline-flex w-fit shrink-0 animate-fade-in items-center gap-1.5 rounded-full border px-2.5 py-1",
          status.chip,
          className,
        )}
      >
        <StatusDot className={cn("size-1.5", status.dot)} pulse={status.pulse || status.spin} />
        <span className="text-[10.5px] font-medium tracking-wide whitespace-nowrap">{status.label}</span>
      </span>
    );
  }
  return (
    <span key={status.label} data-slot="status-badge" className={cn("inline-flex animate-fade-in items-center gap-2", className)}>
      {status.spin ? (
        <Loader2 className="size-3 animate-spin text-brand-soft-foreground" />
      ) : (
        <StatusDot className={status.dot} pulse={status.pulse} />
      )}
      <span className={cn("text-[12.5px] font-medium whitespace-nowrap", status.text)}>{status.label}</span>
    </span>
  );
}

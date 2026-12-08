"use client";

import { useState, type ReactNode } from "react";
import { Check, ChevronRight, CornerDownRight, Loader2, ShieldCheck, ShieldX, Square, X } from "lucide-react";
import { cn } from "../../utils";
import { Reveal } from "../reveal";

/** Where one tool call stands. */
export type ToolStepStatus = "done" | "running" | "failed" | "waiting" | "refused" | "stopped";

/** Props for {@link ToolStepRow}. */
export interface ToolStepRowProps {
  status: ToolStepStatus;
  /** The tool's name as called. */
  name: string;
  /** Formatted time it took, once finished. */
  duration?: string;
  /** Chips after the name, such as the version a call ran. */
  chips?: ReactNode;
  /** The sub-step a running call is on. */
  activity?: string;
  /** Why a failed call failed. */
  error?: string;
  /** What the call needs from its person, held open under the row while it waits. */
  ask?: ReactNode;
  /** What the call made, shown under the row open or not. */
  made?: ReactNode;
  /** What went in and came back, drawn the first time the row opens. */
  children?: ReactNode;
}

/**
 * One tool call in a turn, the full width of the turn: a status glyph, the name, chips, the
 * duration and a chevron; opening it shows the result in a quiet well.
 */
export function ToolStepRow({ status, name, duration, chips, activity, error, ask, made, children }: ToolStepRowProps) {
  const [open, setOpen] = useState(false);
  const [opened, setOpened] = useState(false);
  const running = status === "running";
  const quiet = running || status === "refused" || status === "stopped";

  return (
    <div data-slot="tool-step-row" className="-mx-2 w-[calc(100%+1rem)]">
      <button
        type="button"
        onClick={() => {
          setOpen((o) => !o);
          setOpened(true);
        }}
        aria-expanded={open}
        className="flex w-fit max-w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[13px] transition-colors hover:bg-accent/60"
      >
        {status === "waiting" ? (
          <ShieldCheck className="size-3.5 shrink-0 text-warning" />
        ) : running ? (
          <Loader2 className="size-3.5 shrink-0 animate-spin text-primary" />
        ) : status === "refused" ? (
          <ShieldX className="size-3.5 shrink-0 text-muted-foreground" />
        ) : status === "stopped" ? (
          <Square className="size-3 shrink-0 text-muted-foreground" fill="currentColor" strokeWidth={0} />
        ) : status === "failed" ? (
          <X className="size-3.5 shrink-0 text-destructive" />
        ) : (
          <Check className="size-3.5 shrink-0 text-primary" />
        )}
        <span
          className={cn(
            "min-w-0 truncate font-medium",
            running && "animate-pulse",
            quiet ? "text-muted-foreground" : status === "failed" ? "text-destructive/90" : "text-foreground/85",
          )}
        >
          {running ? `${name}…` : name}
        </span>
        {chips}
        {duration && !running && <span className="shrink-0 font-mono text-[11px] text-muted-foreground tabular-nums">{duration}</span>}
        <ChevronRight className={cn("size-3.5 shrink-0 text-muted-foreground transition-transform", open && "rotate-90")} />
      </button>
      {running && activity && (
        <div className="flex items-center gap-1.5 px-2 pb-1 pl-[30px] text-[12px] text-muted-foreground">
          <CornerDownRight className="size-3 shrink-0" />
          <span className="truncate">{activity}</span>
        </div>
      )}
      {status === "failed" && error && !open && (
        <p className="line-clamp-2 px-2 pb-1 pl-[30px] text-[12px] leading-snug text-destructive/80">{error}</p>
      )}
      {ask && (
        <Reveal open={status === "waiting"} className="px-2 pt-1 pb-1.5">
          {ask}
        </Reveal>
      )}
      {made && <div className="px-2 pt-1 pb-1.5">{made}</div>}
      <Reveal open={open}>
        {opened && (
          <div className="px-2 pt-1 pb-1">
            <div className="space-y-2 rounded-lg border border-border/60 bg-card/40 p-3">{children ?? <p className="text-[12px] text-muted-foreground">No output.</p>}</div>
          </div>
        )}
      </Reveal>
    </div>
  );
}

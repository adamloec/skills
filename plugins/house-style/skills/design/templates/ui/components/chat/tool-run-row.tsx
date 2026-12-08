"use client";

import { useState, type ReactNode } from "react";
import { Check, ChevronRight, Loader2 } from "lucide-react";
import { cn } from "../../utils";
import { Reveal } from "../reveal";

/** Props for {@link ToolRunRow}. */
export interface ToolRunRowProps {
  /** How many calls the run made: "12 tool calls". */
  title: string;
  /** The tools it called, named as called: "read file, list dir". Shown while closed. */
  summary: string;
  /** The call under way, while the run is live. */
  current?: string;
  /** Each call's own `ToolStepRow`. */
  children: ReactNode;
}

/**
 * Tool calls made one after another, folded into one row: the count and the tools beneath it once
 * done, the call under way beside a spinner while live. Opening it shows each call's row.
 */
export function ToolRunRow({ title, summary, current, children }: ToolRunRowProps) {
  const [open, setOpen] = useState(false);
  return (
    <div data-slot="tool-run-row" className="-mx-2 w-[calc(100%+1rem)]">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-fit max-w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[13px] transition-colors hover:bg-accent/60"
      >
        {current ? <Loader2 className="size-3.5 shrink-0 animate-spin text-primary" /> : <Check className="size-3.5 shrink-0 text-primary" />}
        <span className={cn("min-w-0 truncate font-medium", current ? "text-muted-foreground" : "text-foreground/85")}>
          {current ? `${current}…` : title}
        </span>
        {current && <span className="shrink-0 text-[12px] text-muted-foreground">{title}</span>}
        <ChevronRight className={cn("size-3.5 shrink-0 text-muted-foreground transition-transform", open && "rotate-90")} />
      </button>
      {!open && <p className="truncate px-2 pb-1 pl-[30px] text-[12px] text-muted-foreground">{summary}</p>}
      <Reveal open={open}>
        <div className="flex flex-col pl-4">{children}</div>
      </Reveal>
    </div>
  );
}

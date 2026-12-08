"use client";

import { useState, type KeyboardEvent } from "react";
import { ShieldCheck } from "lucide-react";
import { cn } from "../../utils";

/** Props for {@link ApprovalCard}. */
export interface ApprovalCardProps {
  /** The tool the assistant wants to run, as called. */
  tool: string;
  /** What the call can do, when that says more than its name. */
  capability?: string;
  /** The call's input, already formatted. */
  input?: string;
  onApprove: () => void;
  /** Reject, with the reason the person gave to send back, if any. */
  onReject: (reason?: string) => void;
  /** A decision is being sent. */
  busy?: boolean;
}

/**
 * The card a call holds under its row while it waits for its person: what it wants to run and with
 * what, then two choices driven by keyboard (↑↓, enter, 1 or 2) or pointer. Rejecting asks why.
 */
export function ApprovalCard({ tool, capability, input, onApprove, onReject, busy = false }: ApprovalCardProps) {
  const [selected, setSelected] = useState(0);
  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState("");
  const options = [
    { label: "Yes, run it", hint: "1" },
    { label: "No, reject and tell the agent why", hint: "2" },
  ];
  const choose = (index: number) => (index === 0 ? onApprove() : setRejecting(true));

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (rejecting) {
      if (event.key === "Escape") setRejecting(false);
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setSelected((s) => (s === 0 ? 1 : 0));
    } else if (event.key === "Enter") choose(selected);
    else if (event.key === "1" || event.key === "2") choose(Number(event.key) - 1);
  };

  return (
    <div
      data-slot="approval-card"
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="rounded-lg border border-warning/40 bg-warning/[0.04] outline-none focus-visible:ring-1 focus-visible:ring-warning/40"
    >
      <div className="flex items-center gap-2 border-b border-warning/20 px-3.5 py-2">
        <ShieldCheck className="size-3.5 text-warning" />
        <span className="text-[12px] font-semibold text-warning">Approval required</span>
        <span className="ml-auto text-[10px] text-muted-foreground/50">↑↓ · enter</span>
      </div>
      <div className="px-3.5 py-2.5">
        <p className="text-[12px] text-muted-foreground">The agent wants to run</p>
        <p className="mt-1 font-mono text-[12.5px] text-foreground/90">
          {tool}
          {capability && <span className="text-muted-foreground"> · {capability}</span>}
        </p>
        <pre className="mt-2 max-h-44 overflow-auto rounded-md border border-border/60 bg-background/60 px-2.5 py-2 font-mono text-[11px] leading-relaxed text-foreground/80">
          {input ?? "(no input)"}
        </pre>
      </div>
      <div className="border-t border-warning/15 px-2 py-1.5">
        {options.map((option, index) => (
          <button
            key={option.label}
            type="button"
            disabled={busy}
            onClick={() => choose(index)}
            onMouseEnter={() => setSelected(index)}
            className={cn(
              "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[12.5px] transition-colors disabled:opacity-60",
              selected === index ? "bg-warning/10 text-foreground" : "text-muted-foreground hover:text-foreground/90",
            )}
          >
            <span className={cn("w-3 font-mono text-[12px]", selected === index ? "text-warning" : "text-transparent")}>❯</span>
            <span className="flex-1">{option.label}</span>
            <span className="font-mono text-[10px] text-muted-foreground/40">{option.hint}</span>
          </button>
        ))}
        {rejecting && (
          <form
            className="mt-1 flex items-center gap-2 px-2 pb-1"
            onSubmit={(event) => {
              event.preventDefault();
              onReject(reason.trim() || undefined);
            }}
          >
            <input
              autoFocus
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              placeholder="Why not? (optional, sent to the agent; esc to go back)"
              className="min-w-0 flex-1 rounded-md border border-border/60 bg-background/60 px-2.5 py-1.5 text-[12px] text-foreground placeholder:text-muted-foreground/50 focus:ring-1 focus:ring-warning/40 focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy}
              className="shrink-0 rounded-md border border-warning/40 bg-warning/10 px-2.5 py-1.5 text-[12px] font-medium text-warning transition-colors hover:bg-warning/20 disabled:opacity-50"
            >
              {busy ? "Rejecting…" : "Reject"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

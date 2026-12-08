"use client";

import { useState } from "react";
import { ChevronDown, Copy, List, PanelRight, Pencil, Pin, RotateCcw, ShieldCheck, Share2, Trash2, Type } from "lucide-react";
import { Button } from "@/ui/components/button";
import { ApprovalCard } from "@/ui/components/chat/approval-card";
import { AssistantTurn } from "@/ui/components/chat/assistant-turn";
import { ChatHeader } from "@/ui/components/chat/chat-header";
import { ChatThread } from "@/ui/components/chat/chat-thread";
import { COMPOSER_CONTROL, Composer } from "@/ui/components/chat/composer";
import { Prose } from "@/ui/components/chat/prose";
import { ReasoningBlock } from "@/ui/components/chat/reasoning-block";
import { ReplyReceipt } from "@/ui/components/chat/reply-receipt";
import { ThinkingDots } from "@/ui/components/chat/thinking-dots";
import { ToolRunRow } from "@/ui/components/chat/tool-run-row";
import { ToolStepRow } from "@/ui/components/chat/tool-step-row";
import { UserMessage } from "@/ui/components/chat/user-message";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/ui/components/dropdown-menu";
import { IconAction } from "@/ui/components/icon-action";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/ui/components/tooltip";

/** Props for {@link ChatPage}. */
export interface ChatPageProps {
  /** Show a new chat: the centred question and the roomy composer, no thread. */
  fresh?: boolean;
}

/**
 * The chat pattern: a header with the title menu and panel buttons; a bottom-anchored thread of
 * questions and replies (reasoning, folded tool runs, a failed call, a change card, a call waiting
 * on approval, a receipt row); and the composer with its pickers and footer strip. A new chat
 * centres a question over the same composer.
 */
export function ChatPage({ fresh = false }: ChatPageProps) {
  const [draft, setDraft] = useState("");
  const [sent, setSent] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const [decision, setDecision] = useState<"approved" | "rejected" | null>(null);
  const isNew = fresh && sent.length === 0;

  const send = () => {
    setSent((prev) => [...prev, draft.trim()]);
    setDraft("");
    setRunning(true);
  };

  const composer = (
    <Composer
      value={draft}
      onChange={setDraft}
      onSend={send}
      running={running}
      onStop={() => setRunning(false)}
      onAttach={() => undefined}
      roomy={isNew}
      autoFocus={isNew}
      placeholder={isNew ? "Ask anything…" : "Reply…"}
      controls={
        <>
          <button type="button" className={`${COMPOSER_CONTROL} min-w-0 gap-2`}>
            <span className="min-w-0 truncate font-medium">Reasoning model</span>
            <span className="shrink-0 text-muted-foreground">high</span>
            <ChevronDown className="size-3.5 shrink-0 text-muted-foreground" />
          </button>
          <button type="button" className={COMPOSER_CONTROL}>
            <span className="font-medium">Tools</span>
            <span className="font-mono text-[12px] text-muted-foreground tabular-nums">4</span>
            <ChevronDown className="size-3.5 shrink-0 text-muted-foreground" />
          </button>
        </>
      }
      footer={
        <>
          <button
            type="button"
            className="-mx-1.5 flex h-6 min-w-0 items-center gap-1.5 rounded-md px-1.5 transition-colors hover:bg-accent hover:text-foreground"
          >
            <ShieldCheck className="size-3.5 shrink-0" />
            <span className="truncate">Ask before writing</span>
            <ChevronDown className="size-3 shrink-0" />
          </button>
          <span className="ml-auto flex items-center gap-1.5 tabular-nums">
            <svg viewBox="0 0 16 16" className="size-3.5 -rotate-90" aria-hidden>
              <circle cx="8" cy="8" r="6" fill="none" strokeWidth="2.5" className="stroke-border" />
              <circle
                cx="8"
                cy="8"
                r="6"
                fill="none"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={`${0.42 * 2 * Math.PI * 6} ${2 * Math.PI * 6}`}
                className="stroke-muted-foreground transition-[stroke-dasharray] duration-slow"
              />
            </svg>
            42%
          </span>
        </>
      }
    />
  );

  return (
    <section aria-label="Chat" className="relative flex h-full min-w-0 flex-1 flex-col bg-sidebar">
      <ChatHeader
        title={
          isNew ? undefined : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex h-8 min-w-0 items-center gap-1.5 rounded-lg px-2 text-[13px] font-medium text-foreground transition-colors hover:bg-accent data-[state=open]:bg-accent"
                >
                  <span className="truncate">Fix the nightly import</span>
                  <ChevronDown className="size-3.5 shrink-0 text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem>
                  <Pin />
                  Unpin
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Type />
                  Rename
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Share2 />
                  Share
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">
                  <Trash2 />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )
        }
        actions={
          !isNew && (
            <>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon-sm" aria-label="Context" className="text-muted-foreground">
                    <List />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">Context</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon-sm" aria-label="Work" className="text-muted-foreground">
                    <PanelRight />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">What this chat made</TooltipContent>
              </Tooltip>
            </>
          )
        }
      />

      {isNew ? (
        <div className="scrollbar-none flex min-h-0 flex-1 flex-col overflow-y-auto px-4 pb-12">
          <div className="mx-auto mt-auto flex w-full max-w-3xl flex-col items-center gap-3.5 px-2 pb-7 text-center">
            <span className="size-8 rounded-lg bg-brand-500" aria-hidden />
            <h2 className="text-[22px] font-medium tracking-tight text-foreground">What should we work on?</h2>
          </div>
          <div className="mx-auto mb-auto w-full max-w-3xl">{composer}</div>
        </div>
      ) : (
        <>
          <ChatThread>
            <UserMessage
              actions={
                <>
                  <IconAction icon={Copy} label="Copy message" onClick={() => undefined} />
                  <IconAction icon={Pencil} label="Edit" onClick={() => undefined} />
                  <IconAction icon={RotateCcw} label="Retry" onClick={() => undefined} />
                </>
              }
            >
              The nightly import failed twice this week. Can you find out why and fix it?
            </UserMessage>

            <AssistantTurn
              receipt={
                <ReplyReceipt
                  actions={<IconAction icon={Copy} label="Copy reply" onClick={() => undefined} />}
                  onOpenTrace={() => undefined}
                  figures="18.2k tokens · $0.04"
                />
              }
            >
              <ReasoningBlock text="Both failures are in the matching step. I should compare the two traces with a successful run from the same week before touching the project." />
              <ToolRunRow title="4 tool calls" summary="list runs, read trace, read trace, read file">
                <ToolStepRow status="done" name="list runs" duration="210ms">
                  <p className="font-mono text-[11px] text-muted-foreground">12 runs · 2 failed</p>
                </ToolStepRow>
                <ToolStepRow status="done" name="read trace" duration="340ms" />
                <ToolStepRow status="done" name="read trace" duration="290ms" />
                <ToolStepRow status="done" name="read file" duration="80ms" />
              </ToolRunRow>
              <Prose>
                <p>
                  Both failures stop in <code>Match ledger entries</code>. On those nights two refunds shared an amount, so
                  the matcher paired each with the wrong invoice and the reconciliation check refused to continue.
                </p>
                <ul>
                  <li>Mar 4: refunds of $120.00 on invoices 8812 and 8817</li>
                  <li>Mar 6: refunds of $64.50 on invoices 8903 and 8911</li>
                </ul>
                <p>Matching on the invoice number before the amount fixes both. Want me to make that change?</p>
              </Prose>
              <ToolStepRow status="failed" name="write file" duration="40ms" error="Permission denied: this chat can only edit projects, not raw files." />
            </AssistantTurn>

            <UserMessage>Yes, patch the matcher and rerun last night&apos;s import.</UserMessage>

            <AssistantTurn>
              <ToolStepRow
                status="done"
                name="edit project"
                duration="1.1s"
                chips={<span className="shrink-0 rounded-md border border-border px-1.5 py-px font-mono text-[10.5px] text-muted-foreground">v15</span>}
                made={
                  <div className="overflow-hidden rounded-lg border border-border/60 bg-card/40">
                    <div className="flex items-center gap-2 px-3 py-1.5 text-[12.5px]">
                      <span className="min-w-0 truncate font-medium text-foreground">Nightly import</span>
                      <span className="shrink-0 text-muted-foreground">1 step changed</span>
                      <button type="button" className="ml-auto text-[12px] font-medium text-primary transition-colors hover:text-primary/80">
                        Open
                      </button>
                    </div>
                  </div>
                }
              />
              <ToolStepRow
                status={decision === "approved" ? "running" : decision === "rejected" ? "refused" : "waiting"}
                name="run project"
                activity={decision === "approved" ? "Match ledger entries" : undefined}
                ask={
                  <ApprovalCard
                    tool="run_project"
                    capability="projects:run"
                    input={JSON.stringify({ project: "Nightly import", date: "2025-03-06" }, null, 2)}
                    onApprove={() => setDecision("approved")}
                    onReject={() => setDecision("rejected")}
                  />
                }
              />
              {decision === "approved" && <ThinkingDots />}
            </AssistantTurn>

            {sent.map((text, i) => (
              <UserMessage key={i}>{text}</UserMessage>
            ))}
            {running && sent.length > 0 && <ThinkingDots />}
          </ChatThread>

          <div className="shrink-0 px-4 pt-2 pb-5">
            <div className="mx-auto w-full max-w-3xl">{composer}</div>
          </div>
        </>
      )}
    </section>
  );
}

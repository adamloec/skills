"use client";

import { useLayoutEffect, useRef, type KeyboardEvent, type ReactNode } from "react";
import { ArrowUp, Plus, Square } from "lucide-react";
import { cn } from "../../utils";

/** The tallest the field grows before it scrolls, in pixels. */
const MAX_FIELD_PX = 240;

/** The pill buttons in the composer's control row: model, tools, and other per-message settings. */
export const COMPOSER_CONTROL =
  "flex h-[30px] items-center gap-1.5 rounded-lg px-2.5 text-[13px] text-foreground/85 transition-colors hover:bg-accent data-[state=open]:bg-accent data-[state=open]:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50";

/** Props for {@link Composer}. */
export interface ComposerProps {
  value: string;
  onChange: (value: string) => void;
  /** Send what is typed. Enter sends; Shift+Enter breaks the line. */
  onSend: () => void;
  /** A turn is running: send turns into stop. */
  running?: boolean;
  onStop?: () => void;
  /** Attach files. Omit for no attach button. */
  onAttach?: () => void;
  placeholder?: string;
  /** Pickers in the control row, each a `COMPOSER_CONTROL` trigger. */
  controls?: ReactNode;
  /** Settings that ride along with the chat, in a strip under the surface. */
  footer?: ReactNode;
  /** A taller field, for a new chat. */
  roomy?: boolean;
  autoFocus?: boolean;
}

/**
 * Where the person writes: a card that rings brand on focus, an auto-growing field, then a control
 * row of attach, pickers and the round send button (stop while a turn runs). With `footer`, the
 * card sits in a tray with a quiet strip under it.
 */
export function Composer({
  value,
  onChange,
  onSend,
  running = false,
  onStop,
  onAttach,
  placeholder = "Ask anything…",
  controls,
  footer,
  roomy = false,
  autoFocus = false,
}: ComposerProps) {
  const field = useRef<HTMLTextAreaElement>(null);
  const canSend = value.trim().length > 0;

  useLayoutEffect(() => {
    const element = field.current;
    if (!element) return;
    element.style.height = "auto";
    element.style.height = `${Math.min(element.scrollHeight, MAX_FIELD_PX)}px`;
  }, [value]);

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      if (canSend) onSend();
    }
  };

  const surface = (
    <div
      data-slot="composer"
      className="flex flex-col gap-1.5 rounded-xl border border-border/60 bg-card pt-3 pr-2.5 pb-2.5 pl-3 shadow-xs transition-colors focus-within:border-primary/50"
    >
      <textarea
        ref={field}
        rows={1}
        value={value}
        autoFocus={autoFocus}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        aria-label={placeholder}
        className={cn(
          "w-full resize-none bg-transparent px-1 py-0.5 text-[14px] leading-6 text-foreground outline-none placeholder:text-muted-foreground",
          roomy ? "min-h-16" : "min-h-11",
        )}
      />
      <div className="flex items-center gap-1">
        {onAttach && (
          <button
            type="button"
            onClick={onAttach}
            aria-label="Attach files"
            className="flex size-[30px] shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <Plus className="size-4" />
          </button>
        )}
        <div className="flex min-w-0 flex-1 items-center gap-1">{controls}</div>
        {running && !canSend ? (
          <button
            type="button"
            onClick={onStop}
            aria-label="Stop"
            className="flex size-[30px] shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Square className="size-3" fill="currentColor" strokeWidth={0} />
          </button>
        ) : (
          <button
            type="button"
            onClick={onSend}
            disabled={!canSend}
            aria-label={running ? "Queue message" : "Send"}
            className={cn(
              "flex size-[30px] shrink-0 items-center justify-center rounded-full transition-colors",
              canSend ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-accent text-muted-foreground/70",
            )}
          >
            <ArrowUp className="size-4" strokeWidth={2.25} />
          </button>
        )}
      </div>
    </div>
  );

  if (!footer) return surface;
  return (
    <div className="flex flex-col rounded-2xl bg-accent/40 p-1">
      {surface}
      <div className="flex h-[30px] min-w-0 items-center gap-4 px-3 text-[12px] text-muted-foreground">{footer}</div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "../../utils";
import { Reveal } from "../reveal";

/**
 * The assistant's reasoning as a quiet disclosure, never a titled box. Open while the model is
 * still thinking, folded shut the moment it stops; a click toggles it from then on.
 *
 * @param active - The model is still thinking: the label reads "Thinking" and the text shows.
 */
export function ReasoningBlock({ text, active = false }: { text: string; active?: boolean }) {
  const [open, setOpen] = useState(active);
  const wasActive = useRef(active);

  useEffect(() => {
    if (wasActive.current && !active) setOpen(false);
    wasActive.current = active;
  }, [active]);

  return (
    <div data-slot="reasoning-block">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex items-center gap-1 text-[12.5px] text-muted-foreground transition-colors hover:text-foreground"
      >
        <ChevronRight className={cn("size-3 transition-transform", open && "rotate-90")} />
        <span>{active ? "Thinking" : "Reasoning"}</span>
        {active && <span className="ml-0.5 inline-block size-1 animate-pulse rounded-full bg-muted-foreground/40" />}
      </button>
      <Reveal open={open}>
        <div className="mt-1.5 border-l-2 border-border/50 pl-3 text-[12.5px] leading-relaxed whitespace-pre-wrap text-muted-foreground">
          {text}
        </div>
      </Reveal>
    </div>
  );
}

"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { cn } from "../utils";

/** One tab. */
export interface UnderlineTab {
  /** What `onChange` reports and `active` is matched against. */
  id: string;
  label: string;
  /** Items behind the tab. Omit (never 0) when there are none. */
  count?: number;
}

/** Props for {@link UnderlineTabs}. */
export interface UnderlineTabsProps {
  tabs: UnderlineTab[];
  /** Id of the selected tab. */
  active: string;
  onChange: (id: string) => void;
  /** Right-aligned slot on the bar, for an action that must stay in reach. */
  right?: ReactNode;
  className?: string;
}

/**
 * The tab bar: an underline on the active tab and no chrome elsewhere. Controlled. One underline
 * slides to whichever tab is active and re-measures as tabs resize.
 */
export function UnderlineTabs({ tabs, active, onChange, right, className }: UnderlineTabsProps) {
  const bar = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  const ids = tabs.map((t) => t.id).join("\u0000");

  useLayoutEffect(() => {
    const list = bar.current;
    const line = mark.current;
    if (!list || !line) return;
    const place = () => {
      const tab = list.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
      line.style.opacity = tab ? "1" : "0";
      if (!tab) return;
      line.style.width = `${tab.offsetWidth - 16}px`;
      line.style.translate = `${tab.offsetLeft + 8}px 0`;
      line.getBoundingClientRect();
      line.dataset.placed = "";
    };
    place();
    const observer = new ResizeObserver(place);
    list.querySelectorAll('[role="tab"]').forEach((tab) => observer.observe(tab));
    return () => observer.disconnect();
  }, [active, ids]);

  return (
    <div ref={bar} role="tablist" data-slot="underline-tabs" className={cn("relative flex items-center gap-1 border-b border-border", className)}>
      {tabs.map(({ id, label, count }) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={active === id}
          onClick={() => onChange(id)}
          className={cn(
            "relative flex shrink-0 items-center gap-1.5 px-3 py-2.5 text-[13px] font-medium transition-colors",
            active === id ? "text-foreground" : "text-muted-foreground hover:text-foreground/80",
          )}
        >
          <span className="max-w-48 truncate">{label}</span>
          {count != null && (
            <span
              className={cn(
                "font-mono text-[11px] tabular-nums transition-colors",
                active === id ? "text-muted-foreground/70" : "text-muted-foreground/40",
              )}
            >
              {count}
            </span>
          )}
        </button>
      ))}
      <span
        ref={mark}
        aria-hidden
        className="pointer-events-none absolute -bottom-px left-0 h-0.5 rounded-full bg-brand-400 opacity-0 data-placed:transition-[translate,width,opacity] data-placed:duration-base"
      />
      {right && <div className="ml-auto flex items-center">{right}</div>}
    </div>
  );
}

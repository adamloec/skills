"use client";

import { createContext, useContext, type ReactNode } from "react";
import { cn } from "../utils";

/** The footer every scrolling page ends on, handed down from the shell. */
export const ShellFooterContext = createContext<ReactNode>(null);

/**
 * The end of a scrolling page: 48px of room, then the app's footer held at the bottom of the
 * window, with content fading out as it passes under. The shell renders one after every page; a
 * `data-fill` page renders it at the end of its own scroll region instead.
 */
export function ShellFooter() {
  const footer = useContext(ShellFooterContext);
  return (
    <>
      <div data-slot="shell-room" aria-hidden className="mt-auto h-12 shrink-0" />
      {footer && (
        <div data-slot="shell-footer" className="sticky bottom-0 z-20 -mx-6 shrink-0 bg-background px-6">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-full h-6 bg-linear-to-t from-background to-transparent"
          />
          {footer}
        </div>
      )}
    </>
  );
}

/**
 * The shell's main column: the one region that scrolls, with no scrollbar, holding the page in a
 * centred `max-w-5xl` reading column that is the `page` container. The shell wraps it in
 * `PageTransition`, so one page crossfades to the next.
 */
export function ShellMain({ footer, className, children }: { footer?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <ShellFooterContext.Provider value={footer}>
      <main className={cn("@container/page scrollbar-none relative min-w-0 flex-1 overflow-y-auto px-6", className)}>
        <div data-slot="page-content" className="mx-auto flex min-h-full max-w-5xl flex-col pt-6">
          {children}
          <ShellFooter />
        </div>
      </main>
    </ShellFooterContext.Provider>
  );
}

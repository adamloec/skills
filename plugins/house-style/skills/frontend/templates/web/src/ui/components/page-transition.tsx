"use client";

import { useEffect, useState, ViewTransition, type ReactNode } from "react";

/** Props for {@link PageTransition}. */
export interface PageTransitionProps {
  /** Names the page on screen. A navigation that changes it crossfades the region to the new page;
   *  a render that keeps it — a refresh, a revalidation, a filter in the query — never moves. */
  pageKey: string;
  /** The region that crossfades: a single element, captured as it looks on screen. */
  children: ReactNode;
}

/**
 * The move from one page to the next: the page on screen stays until the next one is ready, then
 * the region crossfades to it.
 *
 * A navigation in the App Router is a transition, so React keeps the old page up while the new one
 * renders and, through `ViewTransition`, hands the swap to the browser's View Transitions API. The
 * crossfade is the `page` class in `ui/styles/globals.css`. It runs only when `pageKey` changes, so the
 * region holds still through every other transition that re-renders it. A route group has no
 * `loading.tsx`, which would put a loader up the moment a link is clicked. A browser without view
 * transitions swaps the pages in one cut, still never through a blank.
 */
export function PageTransition({ pageKey, children }: PageTransitionProps) {
  const [onScreen, setOnScreen] = useState(pageKey);
  useEffect(() => setOnScreen(pageKey), [pageKey]);

  return (
    <ViewTransition update={onScreen === pageKey ? "none" : "page"} default="none">
      {children}
    </ViewTransition>
  );
}

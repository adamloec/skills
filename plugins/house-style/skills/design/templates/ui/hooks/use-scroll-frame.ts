"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";

/**
 * The page an element sits in: the child of the shell's page content that holds it.
 *
 * What a header publishes for the content under it goes on the page, which holds both.
 */
export function pageRootOf(element: HTMLElement): HTMLElement | null {
  for (let node: HTMLElement | null = element; node; node = node.parentElement) {
    if (node.parentElement?.dataset.slot === "page-content") return node;
  }
  return element.parentElement;
}

/** The nearest ancestor that scrolls vertically: the shell's main column on an ordinary page. */
export function scrollParentOf(element: HTMLElement): HTMLElement | null {
  for (let node = element.parentElement; node; node = node.parentElement) {
    const { overflowY } = getComputedStyle(node);
    if (overflowY === "auto" || overflowY === "scroll") return node;
  }
  return null;
}

/**
 * Run `onFrame` once per animation frame while the page scrolls, or while the element, the scroll
 * region or its content resizes.
 *
 * The callback writes styles straight onto elements, so scrolling never re-renders React.
 *
 * @param enabled - `false` never attaches it.
 */
export function useScrollFrame(
  ref: RefObject<HTMLElement | null>,
  onFrame: (scroller: HTMLElement) => void,
  enabled = true,
) {
  const latest = useRef(onFrame);
  useLayoutEffect(() => {
    latest.current = onFrame;
  });

  useLayoutEffect(() => {
    if (!enabled) return;
    const element = ref.current;
    const scroller = element && scrollParentOf(element);
    if (!element || !scroller) return;

    let frame = 0;
    const run = () => {
      frame = 0;
      latest.current(scroller);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(run);
    };

    run();
    scroller.addEventListener("scroll", schedule, { passive: true });
    const resize = new ResizeObserver(schedule);
    resize.observe(element);
    resize.observe(scroller);
    if (scroller.firstElementChild) resize.observe(scroller.firstElementChild);
    return () => {
      scroller.removeEventListener("scroll", schedule);
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ref, enabled]);
}

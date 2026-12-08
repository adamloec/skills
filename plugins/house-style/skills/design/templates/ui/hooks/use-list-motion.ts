"use client";

import { useCallback, useEffect, useRef, type RefCallback } from "react";
import autoAnimate, { type AnimationController } from "@formkit/auto-animate";
import { motionTiming } from "../motion";

/**
 * Animate a list's children as they are added, removed and reordered: new items fade in, removed
 * ones fade out, and the rest glide to their new places.
 *
 * Attach the returned ref to the element whose direct children are the items. Timing comes from
 * the motion tokens; reduced motion turns it off.
 *
 * @param enabled - `false` while a change should land without motion, such as a page of results
 *   swapping wholesale.
 */
export function useListMotion<T extends HTMLElement>(enabled = true): RefCallback<T> {
  const controller = useRef<AnimationController | null>(null);

  useEffect(() => {
    if (enabled) controller.current?.enable();
    else controller.current?.disable();
  }, [enabled]);

  return useCallback((element: T | null) => {
    if (!element) return;
    controller.current = autoAnimate(element, motionTiming(element, "base", "out") ?? {});
    return () => {
      controller.current?.destroy?.();
      controller.current = null;
    };
  }, []);
}

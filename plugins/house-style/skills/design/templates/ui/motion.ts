/** A speed the motion tokens name: `--transition-duration-<speed>`. */
export type MotionSpeed = "fast" | "base" | "slow";

/** A curve the motion tokens name: `out` for entries, `in` for exits, `in-out` between two places. */
export type MotionEase = "out" | "in" | "in-out";

/** How long and how eased one motion runs. */
export interface MotionTiming {
  /** Milliseconds. */
  duration: number;
  /** A CSS easing function. */
  easing: string;
}

/**
 * Read a speed and a curve off the motion tokens in `globals.css`, as `element` sees them.
 *
 * Null when the viewer asks for reduced motion or the tokens are absent. A minified build writes
 * `250ms` as `.25s`, so either unit is read.
 */
export function motionTiming(element: Element, speed: MotionSpeed, ease: MotionEase): MotionTiming | null {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  const style = getComputedStyle(element);
  const time = style.getPropertyValue(`--transition-duration-${speed}`).trim();
  const amount = parseFloat(time);
  if (!Number.isFinite(amount)) return null;
  return {
    duration: time.endsWith("ms") ? amount : amount * 1000,
    easing: style.getPropertyValue(`--ease-${ease}`).trim() || "ease",
  };
}

/**
 * Glide an element from where it was drawn to where it is drawn now (FLIP).
 *
 * Measure `from` with `getBoundingClientRect()` before the change, then call this from a layout
 * effect after it. Only transform moves, so the glide runs on the compositor.
 */
export function glideFrom(element: HTMLElement, from: DOMRectReadOnly): Animation | null {
  const timing = motionTiming(element, "slow", "in-out");
  if (!timing) return null;
  const to = element.getBoundingClientRect();
  const dx = from.left - to.left;
  const dy = from.top - to.top;
  if (dx === 0 && dy === 0) return null;
  return element.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], timing);
}

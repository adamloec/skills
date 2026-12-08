"use client";

import { useEffect, useRef, useState } from "react";
import { motionTiming } from "../motion";
import { cn } from "../utils";

/** Props for {@link AnimatedNumber}. */
export interface AnimatedNumberProps {
  /** Target value. Each change animates from wherever the last one left off. */
  value: number;
  /** Locale formatting for the in-flight value, e.g. `{ style: "percent" }`. Defaults to a whole number. */
  formatOptions?: Intl.NumberFormatOptions;
  className?: string;
}

/**
 * A number that counts to its value on the slow motion token and settles, for headline figures
 * fed by polling. Under reduced motion it shows the value at once.
 */
export function AnimatedNumber({ value, formatOptions, className }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const current = useRef(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const from = current.current;
    const timing = ref.current ? motionTiming(ref.current, "slow", "out") : null;
    if (!timing || from === value) {
      current.current = value;
      setDisplay(value);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / timing.duration);
      const next = from + (value - from) * (1 - Math.pow(1 - t, 3));
      current.current = next;
      setDisplay(next);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {formatOptions ? display.toLocaleString(undefined, formatOptions) : Math.round(display).toLocaleString()}
    </span>
  );
}

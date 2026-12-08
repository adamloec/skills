"use client";

import { useEffect, useState } from "react";

/**
 * A steadier copy of `active`: it turns on only once `active` has held for `delay`, and stays on
 * until `active` has been off for `hold`.
 *
 * The delay keeps a quick action from flashing a pending state; the hold keeps a finished state
 * ("Saved") on screen long enough to read.
 *
 * @param active - The raw state, as it changes.
 * @param options - `delay` and `hold`, in milliseconds.
 */
export function useLinger(active: boolean, { delay = 0, hold = 0 }: { delay?: number; hold?: number } = {}): boolean {
  const [on, setOn] = useState(active && delay === 0);

  useEffect(() => {
    if (active === on) return;
    const timer = setTimeout(() => setOn(active), active ? delay : hold);
    return () => clearTimeout(timer);
  }, [active, on, delay, hold]);

  return on || (active && delay === 0);
}

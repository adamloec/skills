"use client";

import { createContext, useCallback, useContext, useLayoutEffect, useRef, type ReactNode } from "react";
import { pageRootOf, useScrollFrame } from "../hooks/use-scroll-frame";
import { clamp01, cn } from "../utils";

/** The strip of page background above a pinned header, so content never shows over its top edge. */
const PIN_PAD = 12;

/** Where the title sits in one of the header's two layouts. */
interface TitleSlot {
  /** The title, drawn here only to hold its space. */
  title: ReactNode;
  /** The title's type in this layout. */
  className?: string;
  /** Registers the element the travelling title is measured against. */
  register: (element: HTMLSpanElement | null) => void;
  /** Whether this layout's copy stays invisible before the header is measured. */
  hidden: boolean;
}

/** Hands each layout its title slot. */
export const TitleSlotContext = createContext<TitleSlot | null>(null);

/**
 * Where the title sits in one of a `CondenseHeader`'s two layouts. It holds the title's space in
 * that layout's type size; the visible title is drawn once, over the header, and travels between
 * the two places as the header condenses.
 */
export function CondenseTitle({ className }: { className?: string }) {
  const place = useContext(TitleSlotContext);
  if (!place) return null;
  const { title, className: type, register, hidden } = place;
  return (
    <span
      ref={register}
      aria-hidden
      className={cn("block min-w-0 truncate", type, hidden ? "invisible" : "group-data-measured/condense:invisible", className)}
    >
      {title}
    </span>
  );
}

/** Props for {@link CondenseHeader}. */
export interface CondenseHeaderProps {
  /** The page's name, rendered as its `h1`. */
  title: ReactNode;
  /** The title's type at rest: size, weight, leading and tracking only. */
  titleClassName: string;
  /** The title's type in the bar. Keep all but the size equal to the rest type, so the move is a pure scale. */
  barTitleClassName: string;
  /** The header as the page opens; places a `CondenseTitle`. */
  rest: ReactNode;
  /** What stays pinned once condensed; places a `CondenseTitle`. */
  bar: ReactNode;
  /** The frame both layouts sit in, such as a card's border and fill. */
  className?: string;
}

/**
 * A page's opening that condenses into a slim pinned bar as the page scrolls.
 *
 * Scrolling crossfades `rest` into `bar` while the title moves and scales between them, tracking
 * the scroll rather than playing on its own. The header's box keeps its full height, so nothing
 * under it moves. The bar's height becomes `--pin-top` on the parent, so `PageControls` pin under
 * it. A page too short to scroll the whole way never condenses (`data-condense="off"`).
 *
 * Render it directly in the page root.
 */
export function CondenseHeader({ title, titleClassName, barTitleClassName, rest, bar, className }: CondenseHeaderProps) {
  const root = useRef<HTMLDivElement>(null);
  const region = useRef<HTMLDivElement>(null);
  const restLayer = useRef<HTMLDivElement>(null);
  const barLayer = useRef<HTMLDivElement>(null);
  const restSlot = useRef<HTMLSpanElement>(null);
  const barSlot = useRef<HTMLSpanElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const registerRest = useCallback((element: HTMLSpanElement | null) => {
    restSlot.current = element;
  }, []);
  const registerBar = useCallback((element: HTMLSpanElement | null) => {
    barSlot.current = element;
  }, []);
  const tail = useRef<HTMLDivElement>(null);
  const measured = useRef<{ restH: number; range: number } | null>(null);
  const flowTop = useRef(0);

  useScrollFrame(root, (scroller) => {
    const nodes = [root, region, restLayer, barLayer, restSlot, barSlot, heading, tail].map((r) => r.current);
    if (nodes.some((node) => !node)) return;
    const [box, frame, restEl, barEl, fromSlot, toSlot, h1, fade] = nodes as HTMLElement[];

    const top = box.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
    const border = frame.offsetHeight - frame.clientHeight;
    const restH = restEl.offsetHeight + border;
    const barH = barEl.offsetHeight + border;
    const range = Math.max(0, restH - barH);
    const restBase = restEl.getBoundingClientRect();
    const barBase = barEl.getBoundingClientRect();
    const fromRect = fromSlot.getBoundingClientRect();
    const toRect = toSlot.getBoundingClientRect();
    const from = new DOMRect(fromRect.left - restBase.left, fromRect.top - restBase.top, fromRect.width, fromRect.height);
    const to = new DOMRect(toRect.left - barBase.left, toRect.top - barBase.top, toRect.width, toRect.height);

    const previous = measured.current;
    if (!previous || previous.restH !== restH || previous.range !== range) {
      box.style.height = `${PIN_PAD + restH}px`;
      box.dataset.measured = "";
    }
    measured.current = { restH, range };

    const parent = box.parentElement;
    const page = pageRootOf(box);
    if (!parent || !page) return;
    if (page.dataset.condense !== "on" || top > -range) flowTop.current = top + scroller.scrollTop;
    const enough = range > 0 && scroller.scrollHeight - scroller.clientHeight >= flowTop.current + range;
    const stick = enough ? `${-range}px` : "";
    const pin = enough ? `${PIN_PAD + barH}px` : "";
    const mode = enough ? "on" : "off";
    if (page.dataset.condense !== mode) page.dataset.condense = mode;
    if (box.style.top !== stick) box.style.top = stick;
    if (parent.style.getPropertyValue("--pin-top") !== pin) {
      if (pin) parent.style.setProperty("--pin-top", pin);
      else parent.style.removeProperty("--pin-top");
    }

    const p = enough ? clamp01(-top / range) : 0;
    const eased = p * p * (3 - 2 * p);
    const scale = from.height ? to.height / from.height : 1;
    const step = (a: number, b: number) => a + (b - a) * eased;

    frame.style.height = `${restH - range * p}px`;
    restEl.style.opacity = String(clamp01(1 - p * 2.2));
    barEl.style.opacity = String(clamp01(p * 1.6 - 0.6));
    restEl.inert = p > 0.5;
    barEl.inert = p <= 0.5;
    h1.style.transform = `translate(${step(from.x, to.x)}px, ${step(from.y, to.y)}px) scale(${step(1, scale)})`;
    h1.style.width = `${step(from.width, to.width / scale)}px`;
    fade.style.opacity = String(p);
  });

  useLayoutEffect(() => {
    const parent = root.current?.parentElement;
    const page = root.current ? pageRootOf(root.current) : null;
    return () => {
      parent?.style.removeProperty("--pin-top");
      if (page) delete page.dataset.condense;
    };
  }, []);

  return (
    <div ref={root} data-slot="condense-header" className="group/condense sticky z-20 -mx-6 -mt-3 bg-background px-6 pt-3">
      <div
        ref={region}
        className={cn(
          "relative [clip-path:inset(-4px_-4px_0_-4px)] group-data-measured/condense:absolute group-data-measured/condense:inset-x-6 group-data-measured/condense:bottom-0",
          className,
        )}
      >
        <TitleSlotContext.Provider value={{ title, className: titleClassName, register: registerRest, hidden: false }}>
          <div ref={restLayer}>{rest}</div>
        </TitleSlotContext.Provider>
        <TitleSlotContext.Provider value={{ title, className: barTitleClassName, register: registerBar, hidden: true }}>
          <div ref={barLayer} className="absolute inset-x-0 top-0 opacity-0">
            {bar}
          </div>
        </TitleSlotContext.Provider>
        <h1
          ref={heading}
          className={cn("invisible absolute top-0 left-0 origin-top-left truncate group-data-measured/condense:visible", titleClassName)}
        >
          {title}
        </h1>
      </div>
      <div
        ref={tail}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-full h-5 bg-linear-to-b from-background to-transparent opacity-0"
      />
    </div>
  );
}

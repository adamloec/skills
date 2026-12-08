"use client";

import { createContext, useContext, useLayoutEffect, useRef, type ComponentProps } from "react";
import { Slot } from "radix-ui";
import { useListMotion } from "../hooks/use-list-motion";
import { pageRootOf, useScrollFrame } from "../hooks/use-scroll-frame";
import { cn } from "../utils";

/** The grid template every row of the enclosing table lays itself out on. */
export const GridColsContext = createContext<string>("");

/**
 * The card table: a bordered card laid out by one shared CSS grid.
 *
 * The column template passes to the header and every row by context, so a column change is one
 * edit. There is no `<table>`, so a row can be a link or a button. Cells stay bespoke: nest spans
 * straight into a `DataTableRow`; only the chrome is shared.
 *
 * @param cols - The grid as a Tailwind class, e.g. `"grid-cols-[minmax(0,1fr)_96px_112px]"`. The
 *   literal must appear in the app's source for Tailwind to generate it.
 * @param animate - Rows ease in, out and into new places, for a list that changes under the
 *   viewer. Leave off where rows change only by navigation or paging.
 */
export function DataTable({
  cols,
  animate = false,
  className,
  children,
  ...props
}: ComponentProps<"div"> & { cols: string; animate?: boolean }) {
  const motion = useListMotion<HTMLDivElement>();
  return (
    <GridColsContext.Provider value={cols}>
      <div
        data-slot="data-table"
        className={cn("overflow-clip rounded-xl border border-border/60 bg-card", className)}
        {...props}
        {...(animate && { ref: motion })}
      >
        {children}
      </div>
    </GridColsContext.Provider>
  );
}

/**
 * The column-label row.
 *
 * @param pinned - Keep it in view under the page's pinned controls while the rows scroll, for the
 *   page's main list. While stuck, the page carries `data-table-pinned`, which removes the
 *   controls' fade so the labels stay crisp.
 */
export function DataTableHeader({ pinned = false, className, ...props }: ComponentProps<"div"> & { pinned?: boolean }) {
  const cols = useContext(GridColsContext);
  const ref = useRef<HTMLDivElement>(null);

  useScrollFrame(
    ref,
    (scroller) => {
      const header = ref.current;
      const page = header && pageRootOf(header);
      if (!header || !page) return;
      const line = parseFloat(getComputedStyle(header).top) || 0;
      const rect = header.getBoundingClientRect();
      const tableTop = header.parentElement?.getBoundingClientRect().top ?? rect.top;
      const stuck = rect.top - scroller.getBoundingClientRect().top <= line + 0.5 && rect.top - tableTop > 1.5;
      if (stuck) page.dataset.tablePinned = "";
      else delete page.dataset.tablePinned;
    },
    pinned,
  );

  useLayoutEffect(() => {
    const page = ref.current ? pageRootOf(ref.current) : null;
    return () => {
      if (page) delete page.dataset.tablePinned;
    };
  }, []);

  return (
    <div
      ref={ref}
      data-slot="data-table-header"
      className={cn(
        "grid items-center gap-3 border-b border-border/50 px-4 py-2.5",
        pinned &&
          "sticky top-[var(--pin-under,var(--pin-top,0px))] z-10 bg-card in-data-table-pinned:shadow-[0_-12px_0_var(--background)]",
        cols,
        className,
      )}
      {...props}
    />
  );
}

/**
 * One column label.
 *
 * @param align - `"right"` for figures and times, matching their cells.
 */
export function DataTableColumn({ align = "left", className, ...props }: ComponentProps<"span"> & { align?: "left" | "right" }) {
  return (
    <span
      data-slot="data-table-column"
      className={cn(
        "text-[10.5px] font-semibold tracking-wide text-muted-foreground/60 uppercase",
        align === "right" && "text-right",
        className,
      )}
      {...props}
    />
  );
}

/**
 * One row on the table's grid.
 *
 * @param asChild - Project the row's grid and hover onto the child: a link to drill in, a button
 *   to open a modal.
 * @param busy - An action on this row is in flight: its cells fade back and it takes no clicks.
 */
export function DataTableRow({
  asChild = false,
  busy = false,
  className,
  ...props
}: ComponentProps<"div"> & { asChild?: boolean; busy?: boolean }) {
  const cols = useContext(GridColsContext);
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp
      data-slot="data-table-row"
      aria-busy={busy || undefined}
      className={cn(
        "grid w-full items-center gap-3 border-b border-border/40 px-4 py-3 text-left transition-colors last:border-0 hover:bg-foreground/[0.025] *:transition-opacity",
        busy && "pointer-events-none *:opacity-50",
        cols,
        className,
      )}
      {...props}
    />
  );
}

/** A full-width strip that groups the rows after it. Compose its label inline: glyph, name, count. */
export function DataTableSection({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="data-table-section"
      className={cn(
        "flex items-center gap-2 border-b border-border/40 bg-muted/30 px-4 py-2 text-[11px] font-medium tracking-wide text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

/** The table's body when there are no rows: its first run, or its no-matches state. */
export function DataTableEmpty({ className, ...props }: ComponentProps<"div">) {
  return (
    <div data-slot="data-table-empty" className={cn("px-4 py-12 text-center text-[13px] text-muted-foreground", className)} {...props} />
  );
}

/** The footer strip, usually holding pagination. */
export function DataTableFooter({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="data-table-footer" className={cn("border-t border-border/50 px-4 py-2.5", className)} {...props} />;
}

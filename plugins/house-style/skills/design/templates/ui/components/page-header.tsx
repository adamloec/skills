import type { ReactNode } from "react";
import { CondenseHeader, CondenseTitle } from "./condense-header";
import { PageControls } from "./page-controls";

/** The title's type at rest and in the condensed bar: equal but for size, so the move is a scale. */
const TITLE = "text-[22px] leading-tight font-semibold tracking-[-0.02em] text-foreground";
const BAR_TITLE = "text-[15px] leading-tight font-semibold tracking-[-0.02em] text-foreground";

/** Props for {@link PageHeader}. */
export interface PageHeaderProps {
  title: ReactNode;
  /** How many things the page lists. Omit for none, and while there are none. */
  count?: number;
  /** One sentence on what the page is for. */
  description?: ReactNode;
  /** The page's primary action, beside the title. */
  action?: ReactNode;
  /** The bar's right side once the header condenses: figures worth keeping in view. */
  condensed?: ReactNode;
  /** Tabs, filters, search: pinned while the page scrolls. */
  controls?: ReactNode;
}

/**
 * An index page's opening: its name, how many things it lists, what it is for and its main action,
 * then the controls that stay pinned while it scrolls. As the page scrolls the opening condenses
 * into a slim bar with the name, the count and `condensed`.
 *
 * Renders as siblings: place it directly in the page root (`flex flex-col gap-5`).
 */
export function PageHeader({ title, count, description, action, condensed, controls }: PageHeaderProps) {
  const pill = count != null && (
    <span className="mt-0.5 rounded-full border border-border/60 bg-muted/40 px-2 py-0.5 font-mono text-[11px] text-muted-foreground/70 tabular-nums">
      {count}
    </span>
  );

  return (
    <>
      <CondenseHeader
        title={title}
        titleClassName={TITLE}
        barTitleClassName={BAR_TITLE}
        rest={
          <header data-slot="page-header" className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2.5">
                <CondenseTitle />
                {pill}
              </div>
              {description && <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-muted-foreground/80">{description}</p>}
            </div>
            {action && <div className="flex shrink-0 items-center gap-2">{action}</div>}
          </header>
        }
        bar={
          <div className="flex h-10 items-center gap-2.5">
            <CondenseTitle className="shrink-0" />
            {pill}
            {condensed && <div className="ml-auto flex shrink-0 items-center gap-5">{condensed}</div>}
          </div>
        }
      />
      {controls && <PageControls>{controls}</PageControls>}
    </>
  );
}

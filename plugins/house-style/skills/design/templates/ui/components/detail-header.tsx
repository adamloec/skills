import type { ReactNode } from "react";
import type { LinkComponent } from "../link";
import { cn } from "../utils";
import { BackLink } from "./back-link";
import { CondenseHeader, CondenseTitle } from "./condense-header";
import { MetaLine } from "./meta-line";
import { PageControls } from "./page-controls";

/** The detail card's frame, and its title's type at rest and in the condensed bar. */
const CARD = "rounded-xl border border-border/60 bg-card";
const TITLE = "text-[19px] font-semibold tracking-tight";
const BAR_TITLE = "text-[15px] font-semibold tracking-tight";

/** Props for {@link DetailHeader}. */
export interface DetailHeaderProps {
  /** The list this page belongs to. */
  back?: { href: string; label: ReactNode };
  /** Right of the back link: a filter that scopes the whole page. */
  aside?: ReactNode;
  /** The thing's mark, usually a `DetailTile`. */
  tile?: ReactNode;
  title: ReactNode;
  /** Beside the title: a status pill. */
  status?: ReactNode;
  description?: ReactNode;
  /** Facts, as a dot-separated line. */
  meta?: ReactNode[];
  /** The card's right side. */
  actions?: ReactNode;
  /** The bar's right side once the card condenses. Omit and the card scrolls away instead. */
  condensed?: ReactNode;
  /** Tabs and filters, pinned while the page scrolls. */
  controls?: ReactNode;
  /** The host framework's link component, for the back link. */
  linkComponent?: LinkComponent;
  /** Under the facts: a row of figures. */
  children?: ReactNode;
}

/**
 * A detail page's opening: the way back, one card saying what this is, its state and the facts
 * that describe it, then the controls that stay pinned while it scrolls.
 *
 * Renders as siblings: place it directly in the page root, as with `PageHeader`.
 */
export function DetailHeader({
  back,
  aside,
  tile,
  title,
  status,
  description,
  meta,
  actions,
  condensed,
  controls,
  linkComponent,
  children,
}: DetailHeaderProps) {
  const body = (heading: ReactNode) => (
    <div className="flex items-start gap-3 px-5 py-4">
      {tile}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2.5">
          {heading}
          {status}
        </div>
        {description && <p className="mt-1.5 max-w-2xl text-[13px] text-muted-foreground">{description}</p>}
        {meta && meta.length > 0 && <MetaLine items={meta} className="mt-1.5" />}
        {children}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );

  return (
    <>
      {(back || aside) && (
        <div className="flex items-center justify-between gap-4">
          {back && (
            <BackLink href={back.href} linkComponent={linkComponent}>
              {back.label}
            </BackLink>
          )}
          {aside}
        </div>
      )}
      {condensed ? (
        <CondenseHeader
          title={title}
          titleClassName={TITLE}
          barTitleClassName={BAR_TITLE}
          className={CARD}
          rest={body(<CondenseTitle className="min-w-0" />)}
          bar={
            <div className="flex h-12 items-center gap-3 px-5">
              <CondenseTitle className="min-w-0 shrink" />
              {status}
              <div className="ml-auto flex shrink-0 items-center gap-5">{condensed}</div>
            </div>
          }
        />
      ) : (
        <div data-slot="detail-header" className={CARD}>
          {body(<h1 className={cn("min-w-0 truncate", TITLE)}>{title}</h1>)}
        </div>
      )}
      {controls && <PageControls>{controls}</PageControls>}
    </>
  );
}

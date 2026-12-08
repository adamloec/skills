import type { ComponentType, ReactNode } from "react";
import type { LinkComponent } from "../link";
import { cn } from "../utils";

/** Props for {@link PageAction}. */
export interface PageActionProps {
  /** Leading glyph. A `Plus` turns a quarter on hover. */
  icon?: ComponentType<{ className?: string }>;
  /** Navigate here instead of running `onClick`. */
  href?: string;
  /** The host framework's link component, used with `href`. Defaults to a plain anchor. */
  linkComponent?: LinkComponent;
  /** Run on click, when there is no `href`. */
  onClick?: () => void;
  /** Verb and noun: "New project". */
  children: ReactNode;
  disabled?: boolean;
  className?: string;
}

/**
 * The page's one primary action, beside its title: a filled brand button whose glyph turns on
 * hover. A link with `href`, a button otherwise.
 */
export function PageAction({ icon: Icon, href, linkComponent, onClick, children, disabled, className }: PageActionProps) {
  const classes = cn(
    "group flex shrink-0 items-center gap-2 rounded-lg bg-primary px-4 py-2 text-[13px] font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 disabled:bg-accent disabled:text-muted-foreground disabled:shadow-none",
    className,
  );
  const content = (
    <>
      {Icon && <Icon className="size-3.5 transition-transform group-hover:rotate-90" />}
      {children}
    </>
  );
  if (href) {
    const Link = linkComponent ?? "a";
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} disabled={disabled} className={classes}>
      {content}
    </button>
  );
}

import type { ComponentType, ReactNode } from "react";
import { cn } from "../utils";

/** Props for {@link EmptyState}. */
export interface EmptyStateProps {
  /** Glyph for the tile; the tile sizes it. Omit only where the space is too small for one. */
  icon?: ComponentType<{ className?: string }>;
  /** What is missing, stated plainly: "No projects yet". */
  title: string;
  /** How to make it stop being empty, or who can. */
  description?: string;
  /** The call to action, rendered last. */
  action?: ReactNode;
  /** Anything richer than a description, above the action. */
  children?: ReactNode;
  /** Smaller tile and tighter spacing, for an empty state inside a card or panel. */
  compact?: boolean;
  className?: string;
}

/**
 * The centred "nothing here" state for a page, card or panel.
 *
 * A list's first run renders inside its own `DataTable` instead (see `DataTableEmpty`), so the
 * empty page previews the structure that fills in.
 */
export function EmptyState({ icon: Icon, title, description, action, children, compact = false, className }: EmptyStateProps) {
  return (
    <div
      data-slot="empty-state"
      className={cn("flex flex-col items-center justify-center text-center", compact ? "py-8" : "py-16", className)}
    >
      {Icon && (
        <div
          className={cn(
            "mb-4 flex items-center justify-center rounded-lg bg-muted",
            compact ? "size-10 [&_svg]:size-5" : "size-14 [&_svg]:size-7",
          )}
        >
          <Icon className="text-muted-foreground" />
        </div>
      )}
      <p className={cn("font-medium text-foreground", compact ? "text-[13px]" : "text-[15px]")}>{title}</p>
      {description && (
        <p className={cn("mt-1 max-w-md text-muted-foreground", compact ? "text-[12px]" : "text-[13px]")}>{description}</p>
      )}
      {children && <div className="mt-6 w-full max-w-md">{children}</div>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

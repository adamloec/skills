import type { ReactNode } from "react";
import { Eyebrow } from "./eyebrow";

/**
 * The last section of a detail page or settings tab: one destructive action, said plainly.
 * Confirmation is the caller's: `onAction` opens a confirm dialog.
 */
export function DangerZone({
  title,
  description,
  actionLabel,
  onAction,
  disabled,
}: {
  /** What the action is: "Archive project". Omit when the description says it. */
  title?: string;
  /** What it does and what it cannot undo. */
  description: ReactNode;
  actionLabel: string;
  onAction: () => void;
  disabled?: boolean;
}) {
  return (
    <div data-slot="danger-zone">
      <Eyebrow className="mb-2.5">Danger zone</Eyebrow>
      <div className="flex items-center justify-between gap-5 rounded-lg border border-border/60 px-4 py-3.5">
        <div>
          {title && <div className="text-[13px] font-medium">{title}</div>}
          <div className={title ? "mt-0.5 text-[11.5px] text-muted-foreground" : "text-[12.5px] text-muted-foreground"}>
            {description}
          </div>
        </div>
        <button
          type="button"
          disabled={disabled}
          onClick={onAction}
          className="shrink-0 rounded-lg border border-destructive/30 px-3.5 py-2 text-[12.5px] font-medium text-destructive/90 transition-colors hover:bg-destructive/10 disabled:opacity-50"
        >
          {actionLabel}
        </button>
      </div>
    </div>
  );
}

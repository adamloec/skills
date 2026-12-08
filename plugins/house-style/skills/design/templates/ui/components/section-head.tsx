import type { ReactNode } from "react";

/** The head of a list inside a card: a title, one line on what it holds, and an optional action. */
export function SectionHead({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div data-slot="section-head" className="flex items-start justify-between gap-4 border-b border-border/50 px-5 py-3.5">
      <div>
        <div className="text-[13px] font-semibold text-foreground">{title}</div>
        {description && <div className="mt-0.5 text-[12px] text-muted-foreground">{description}</div>}
      </div>
      {action}
    </div>
  );
}

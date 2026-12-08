import type { ComponentType } from "react";

/** A thing's mark on its detail card: its glyph on a brand-tinted tile. */
export function DetailTile({ icon: Icon }: { icon: ComponentType<{ className?: string; strokeWidth?: number }> }) {
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] border border-brand-500/20 bg-brand-500/10">
      <Icon className="size-[18px] text-brand-soft-foreground" strokeWidth={1.75} />
    </span>
  );
}

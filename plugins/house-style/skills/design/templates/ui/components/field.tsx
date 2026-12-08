import type { ReactNode } from "react";

/**
 * One fact in a definition grid: an uppercase label over its value.
 *
 * Lay several out with `grid grid-cols-2 gap-x-8 gap-y-5 @lg/page:grid-cols-3`. Wrap figures in
 * `font-mono`.
 */
export function Field({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div data-slot="field" className={className}>
      <div className="text-[11px] tracking-wider text-muted-foreground/55 uppercase">{label}</div>
      <div className="mt-1 text-[13px] text-foreground/90">{children}</div>
    </div>
  );
}

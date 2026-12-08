import type { ReactNode } from "react";

/** A label over a monospaced value, for header rows and panels: `StatTile` without the card. */
export function StatItem({ label, value, className }: { label: string; value: ReactNode; className?: string }) {
  return (
    <div data-slot="stat-item" className={className}>
      <div className="text-[11px] tracking-wide text-muted-foreground/60 uppercase">{label}</div>
      <div className="mt-0.5 font-mono text-[15px] font-semibold tracking-tight text-foreground/90">{value}</div>
    </div>
  );
}

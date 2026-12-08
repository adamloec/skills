import type { ReactNode } from "react";

/** A titled card framing one chart. It owns the heading; the chart owns its own height. */
export function ChartCard({
  title,
  subtitle,
  right,
  children,
}: {
  title: string;
  /** What the chart spans: "Daily · last 30 days". */
  subtitle?: string;
  /** Trailing slot on the heading row: a legend. */
  right?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div data-slot="chart-card" className="rounded-xl border border-border bg-card/40 p-4">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[13px] font-semibold tracking-tight text-foreground/90">{title}</h3>
          {subtitle && <p className="mt-0.5 text-[11px] text-muted-foreground">{subtitle}</p>}
        </div>
        {right}
      </div>
      {children}
    </div>
  );
}

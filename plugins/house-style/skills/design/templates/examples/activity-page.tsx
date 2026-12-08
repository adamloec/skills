"use client";

import { useMemo, useState } from "react";
import { Activity, SearchX } from "lucide-react";
import { AnimatedNumber } from "@/ui/components/animated-number";
import { ChartCard } from "@/ui/components/chart-card";
import {
  DataTable,
  DataTableColumn,
  DataTableEmpty,
  DataTableHeader,
  DataTableRow,
} from "@/ui/components/data-table";
import { EmptyState } from "@/ui/components/empty-state";
import { FilterChip } from "@/ui/components/filter-chip";
import { MeterBar } from "@/ui/components/meter-bar";
import { PageHeader } from "@/ui/components/page-header";
import { SearchField } from "@/ui/components/search-field";
import { SegmentedControl } from "@/ui/components/segmented-control";
import { StatTile } from "@/ui/components/stat-tile";
import { StatusBadge, StatusDot } from "@/ui/components/status-badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/ui/components/tooltip";
import { cn } from "@/ui/utils";
import type { ActivityTotals, DailyRuns, RunStatus, RunSummary } from "./sample-data";
import { RUN_STATUS, RUN_TRIGGER } from "./status";

/** The ranges the page can span. */
type Range = "24h" | "7d" | "30d";

/** How each range is named in tile labels. */
const RANGE_LABEL: Record<Range, string> = { "24h": "24h", "7d": "7 days", "30d": "30 days" };

/** The status filters, "All" first. */
const FILTERS: ("all" | RunStatus)[] = ["all", "running", "waiting", "completed", "failed"];

/** The runs table: status, run, trigger and duration from @2xl, start. */
const COLS =
  "grid-cols-[132px_minmax(0,1fr)_84px] @2xl/page:grid-cols-[132px_minmax(0,1fr)_96px_76px_84px]";

/** Props for {@link ActivityPage}. */
export interface ActivityPageProps {
  totals: ActivityTotals;
  /** One entry per day of the range, oldest first. */
  daily: DailyRuns[];
  /** The latest runs across every project, newest first. */
  runs: RunSummary[];
}

/**
 * The dashboard pattern: a header whose range picker is its action and whose key figures stay in
 * the condensed bar; a row of stat tiles; one compact row of chart cards; then the runs table with
 * its filters and column labels pinned. A range with nothing in it is one empty state, not five
 * empty widgets.
 */
export function ActivityPage({ totals, daily, runs }: ActivityPageProps) {
  const [range, setRange] = useState<Range>("30d");
  const [filter, setFilter] = useState<"all" | RunStatus>("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const byStatus = Object.fromEntries(FILTERS.map((f) => [f, 0])) as Record<"all" | RunStatus, number>;
    for (const run of runs) {
      byStatus.all += 1;
      if (run.status in byStatus) byStatus[run.status] += 1;
    }
    return byStatus;
  }, [runs]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return runs.filter(
      (run) =>
        (filter === "all" || run.status === filter) &&
        (!needle || run.ref.includes(needle) || run.project.toLowerCase().includes(needle)),
    );
  }, [runs, filter, query]);

  const busiest = Math.max(1, ...daily.map((d) => d.completed + d.failed));
  const completed = daily.reduce((sum, d) => sum + d.completed, 0);
  const failed = daily.reduce((sum, d) => sum + d.failed, 0);
  const slowest = [
    { name: "Escalation router", p95Ms: 8400 },
    { name: "Nightly import", p95Ms: 6100 },
    { name: "Vendor sync", p95Ms: 3900 },
    { name: "Support digest", p95Ms: 1700 },
  ];
  const pct = totals.successRate == null ? null : Math.round(totals.successRate * 1000) / 10;

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="Activity"
        description="Every run across your projects: how many, how they ended, and what they cost."
        action={
          <SegmentedControl
            label="Range"
            value={range}
            onValueChange={setRange}
            options={[
              { value: "24h", label: "24h" },
              { value: "7d", label: "7d" },
              { value: "30d", label: "30d" },
            ]}
          />
        }
        condensed={
          totals.runs > 0 && (
            <>
              <span className="text-[12px] text-muted-foreground">
                <span className="font-mono text-foreground/90 tabular-nums">{totals.runs.toLocaleString()}</span> runs
              </span>
              {pct != null && (
                <span className="text-[12px] text-muted-foreground">
                  <span className="font-mono text-foreground/90 tabular-nums">{pct}%</span> success
                </span>
              )}
              <span className="text-[12px] text-muted-foreground">
                <span className="font-mono text-foreground/90 tabular-nums">{totals.spend}</span> spend
              </span>
            </>
          )
        }
        controls={
          totals.runs > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
              <div role="group" aria-label="Filter by status" className="flex flex-wrap items-center gap-0.5">
                {FILTERS.map((f) => (
                  <FilterChip
                    key={f}
                    label={f === "all" ? "All" : RUN_STATUS[f].label}
                    count={counts[f]}
                    active={filter === f}
                    onClick={() => setFilter(f)}
                  />
                ))}
              </div>
              <SearchField value={query} onChange={setQuery} placeholder="Search runs" />
            </div>
          )
        }
      />

      {totals.runs === 0 ? (
        <div className="rounded-2xl border border-border/60 bg-card/40">
          <EmptyState
            icon={Activity}
            title={`No runs in the last ${RANGE_LABEL[range]}`}
            description="Runs appear here as soon as a project starts one. Pick a longer range to look further back."
          />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3.5 @4xl/page:grid-cols-5">
            <StatTile label={`Runs · ${RANGE_LABEL[range]}`} value={totals.runs} delta={{ text: "+12%", good: true }} />
            <StatTile label={`Spend · ${RANGE_LABEL[range]}`} value={totals.spend} />
            <StatTile
              label="Success rate"
              value={pct != null ? <AnimatedNumber value={pct / 100} formatOptions={{ style: "percent", maximumFractionDigits: 1 }} /> : "—"}
            >
              {pct != null && <MeterBar value={pct} className="mt-3 h-1" trackClassName="bg-muted" />}
            </StatTile>
            <StatTile label="p95 latency" value={totals.p95} sub={<span className="font-mono">avg {totals.avg}</span>} />
            <StatTile label="Active now" value={totals.running}>
              {totals.running > 0 && (
                <div className="mt-2.5 flex items-center gap-2 text-[11px] text-brand-soft-foreground">
                  <StatusDot className="bg-brand-300" pulse />
                  running
                </div>
              )}
            </StatTile>
          </div>

          <div className="grid gap-4 @4xl/page:grid-cols-3">
            <ChartCard title="Runs" subtitle={`Daily · last ${RANGE_LABEL[range]}`}>
              <div className="flex h-[140px] items-end gap-[3px]">
                {daily.map((d) => (
                  <Tooltip key={d.day}>
                    <TooltipTrigger asChild>
                      <div
                        className="flex min-w-0 flex-1 flex-col justify-end overflow-hidden rounded-t-[3px]"
                        style={{ height: `${((d.completed + d.failed) / busiest) * 100}%` }}
                      >
                        <div className="bg-destructive/80" style={{ height: `${(d.failed / Math.max(1, d.completed + d.failed)) * 100}%` }} />
                        <div className="flex-1 bg-brand-500" />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <div className="text-muted-foreground">{d.day}</div>
                      <div className="font-mono">
                        {d.completed} completed · {d.failed} failed
                      </div>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </div>
            </ChartCard>

            <ChartCard title="Outcomes" subtitle="Completed ÷ attempted">
              <MeterBar
                className="h-2"
                segments={[
                  { value: completed, className: "bg-brand-500" },
                  { value: failed, className: "bg-destructive/80" },
                ]}
              />
              <div className="mt-4 flex flex-col gap-2.5">
                {[
                  { label: "Completed", value: completed, dot: "bg-brand-500" },
                  { label: "Failed", value: failed, dot: "bg-destructive" },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between text-[12.5px]">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <StatusDot className={row.dot} />
                      {row.label}
                    </span>
                    <span className="font-mono text-foreground/80 tabular-nums">{row.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </ChartCard>

            <ChartCard title="Slowest projects" subtitle="p95 run time">
              <div className="flex flex-col gap-3">
                {slowest.map((row) => (
                  <div key={row.name}>
                    <div className="mb-1 flex items-center justify-between text-[12px]">
                      <span className="truncate text-foreground/80">{row.name}</span>
                      <span className="font-mono text-muted-foreground tabular-nums">{(row.p95Ms / 1000).toFixed(1)}s</span>
                    </div>
                    <MeterBar value={row.p95Ms} max={slowest[0].p95Ms} className="h-1" trackClassName="bg-muted" />
                  </div>
                ))}
              </div>
            </ChartCard>
          </div>

          <DataTable cols={COLS}>
            <DataTableHeader pinned>
              <DataTableColumn>Status</DataTableColumn>
              <DataTableColumn>Run / Project</DataTableColumn>
              <DataTableColumn className="hidden @2xl/page:block">Trigger</DataTableColumn>
              <DataTableColumn className="hidden @2xl/page:block">Duration</DataTableColumn>
              <DataTableColumn align="right">Started</DataTableColumn>
            </DataTableHeader>
            {visible.length === 0 ? (
              <DataTableEmpty>
                <SearchX className="mx-auto size-5 text-muted-foreground/30" strokeWidth={1.5} />
                <p className="mt-2.5 text-[13px] text-muted-foreground/70">No runs match.</p>
                <button
                  type="button"
                  onClick={() => {
                    setFilter("all");
                    setQuery("");
                  }}
                  className="mt-2 text-[12px] font-medium text-primary transition-colors hover:text-primary/80"
                >
                  Clear filters
                </button>
              </DataTableEmpty>
            ) : (
              visible.map((run) => (
                <DataTableRow key={run.id} asChild>
                  <button type="button">
                    <StatusBadge status={RUN_STATUS[run.status]} />
                    <span className="min-w-0">
                      <span className="block truncate font-mono text-[12.5px] font-medium text-foreground/90">{run.ref}</span>
                      <span className="block truncate text-[11px] text-muted-foreground">{run.project}</span>
                    </span>
                    <span className="hidden @2xl/page:block">
                      <span className={cn("inline-flex rounded-md px-2 py-[3px] text-[11px] font-medium", RUN_TRIGGER[run.trigger].className)}>
                        {RUN_TRIGGER[run.trigger].label}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "hidden font-mono text-xs @2xl/page:block",
                        run.status === "running" ? "text-brand-soft-foreground" : run.status === "waiting" ? "text-warning" : "text-foreground/70",
                      )}
                    >
                      {run.duration ?? (run.status === "running" || run.status === "waiting" ? "…" : "—")}
                    </span>
                    <span className="text-right font-mono text-[11.5px] text-muted-foreground">{run.started}</span>
                  </button>
                </DataTableRow>
              ))
            )}
          </DataTable>
        </>
      )}
    </div>
  );
}

"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { AlertTriangle, FolderKanban, Pause, Play } from "lucide-react";
import { useConfirm } from "@/ui/components/confirm-dialog";
import { DangerZone } from "@/ui/components/danger-zone";
import { DataTable, DataTableColumn, DataTableHeader, DataTableRow } from "@/ui/components/data-table";
import { DetailHeader } from "@/ui/components/detail-header";
import { DetailTile } from "@/ui/components/detail-tile";
import { Eyebrow } from "@/ui/components/eyebrow";
import { Field } from "@/ui/components/field";
import { PageAction } from "@/ui/components/page-action";
import { Reveal } from "@/ui/components/reveal";
import { SectionHead } from "@/ui/components/section-head";
import { Sparkbars } from "@/ui/components/sparkbars";
import { StatusBadge } from "@/ui/components/status-badge";
import { UnderlineTabs } from "@/ui/components/underline-tabs";
import { cn } from "@/ui/utils";
import type { ProjectRecord } from "./sample-data";
import { PROJECT_STATUS, RUN_STATUS, RUN_TRIGGER } from "./status";

/** The detail page's tabs, in order. */
type TabId = "overview" | "runs" | "versions" | "settings";

/** The runs table: status, run, trigger from @2xl, duration, start. */
const RUN_COLS =
  "grid-cols-[132px_minmax(0,1fr)_76px_84px] @2xl/page:grid-cols-[132px_minmax(0,1fr)_96px_76px_84px]";

/** Props for {@link ProjectDetail}. */
export interface ProjectDetailProps {
  record: ProjectRecord;
  /** Whether the viewer may run, pause, promote and delete. Settings is hidden otherwise. */
  canWrite: boolean;
  /** Pause or resume; resolves with an error message on failure, null on success. */
  setPaused: (paused: boolean) => Promise<string | null>;
  /** Delete the project; resolves with an error message on failure, null on success. */
  remove: () => Promise<string | null>;
}

/**
 * The detail pattern: a back link, one identity card (tile, title, status pill, description, a
 * dot-separated line of facts, the primary action), pinned underline tabs, then one body per tab —
 * eyebrow sections with a heartbeat and a field grid, a lead line over a card table, a timeline
 * under a section head, and setting rows ending in the danger zone.
 */
export function ProjectDetail({ record, canWrite, setPaused, remove }: ProjectDetailProps) {
  const { project } = record;
  const [tab, setTab] = useState<TabId>("overview");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const confirm = useConfirm();
  const paused = project.status === "paused";
  const success = record.successRate == null ? "—" : `${Math.round(record.successRate * 100)}%`;

  const act = (action: () => Promise<string | null>) =>
    startTransition(async () => {
      setError(null);
      setError(await action());
    });

  const deleteProject = async () => {
    const ok = await confirm({
      title: "Delete project",
      description: `"${project.name}" and its run history will be permanently deleted. This can't be undone.`,
      confirmLabel: "Delete",
      destructive: true,
    });
    if (ok) act(remove);
  };

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "runs", label: "Runs", count: record.recent.length || undefined },
    { id: "versions", label: "Versions", count: record.versions.length || undefined },
    ...(canWrite ? [{ id: "settings", label: "Settings" }] : []),
  ];

  return (
    <div className="flex flex-col gap-5">
      <DetailHeader
        back={{ href: "/projects", label: "All projects" }}
        linkComponent={Link}
        tile={<DetailTile icon={FolderKanban} />}
        title={project.name}
        status={<StatusBadge status={PROJECT_STATUS[project.status]} pill />}
        description={project.description}
        meta={[
          project.team,
          <span key="env" className="capitalize">
            {record.environment}
          </span>,
          project.version != null && (
            <span key="version" className="font-mono">
              v{project.version}
            </span>
          ),
          <span key="runs">
            <span className="font-mono">{record.runs24h}</span> {record.runs24h === 1 ? "run" : "runs"} · 24h
          </span>,
          <span key="success">
            <span className="font-mono">{success}</span> success
          </span>,
          `last run ${record.lastRun ?? "never"}`,
        ]}
        actions={canWrite && !paused && <PageAction icon={Play}>Run now</PageAction>}
        controls={<UnderlineTabs tabs={tabs} active={tab} onChange={(id) => setTab(id as TabId)} />}
      />

      <div>
      <Reveal open={error != null} className="pb-5">
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/[0.06] px-4 py-3 text-[12.5px] text-destructive/90"
        >
          <AlertTriangle className="mt-px size-4 shrink-0" />
          <span>{error}</span>
        </div>
      </Reveal>

      {tab === "runs" ? (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <p className="text-[12.5px] text-muted-foreground">Every run of this project, newest first.</p>
            <Link href="/activity" className="text-[11.5px] text-brand-soft-foreground hover:underline">
              Open in Activity →
            </Link>
          </div>
          <DataTable cols={RUN_COLS}>
            <DataTableHeader>
              <DataTableColumn>Status</DataTableColumn>
              <DataTableColumn>Run</DataTableColumn>
              <DataTableColumn className="hidden @2xl/page:block">Trigger</DataTableColumn>
              <DataTableColumn>Duration</DataTableColumn>
              <DataTableColumn align="right">Started</DataTableColumn>
            </DataTableHeader>
            {record.recent.slice(0, 10).map((run) => (
              <DataTableRow key={run.id} asChild>
                <button type="button">
                  <StatusBadge status={RUN_STATUS[run.status]} />
                  <span className="min-w-0">
                    <span className="block truncate font-mono text-[12.5px] font-medium text-foreground/90">{run.ref}</span>
                    <span className="block truncate text-[11px] text-muted-foreground">
                      {run.project} · v{project.version}
                    </span>
                  </span>
                  <span className="hidden @2xl/page:block">
                    <span className={cn("inline-flex rounded-md px-2 py-[3px] text-[11px] font-medium", RUN_TRIGGER[run.trigger].className)}>
                      {RUN_TRIGGER[run.trigger].label}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "font-mono text-xs",
                      run.status === "running"
                        ? "text-brand-soft-foreground"
                        : run.status === "waiting"
                          ? "text-warning"
                          : "text-foreground/70",
                    )}
                  >
                    {run.duration ?? (run.status === "running" || run.status === "waiting" ? "…" : "—")}
                  </span>
                  <span className="text-right font-mono text-[11.5px] text-muted-foreground">{run.started}</span>
                </button>
              </DataTableRow>
            ))}
          </DataTable>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border/60 bg-card">
          {tab === "overview" && (
            <div className="flex flex-col gap-7 p-5">
              <div>
                <Eyebrow className="mb-2.5">Recent activity</Eyebrow>
                <Sparkbars
                  emptyText="No runs yet."
                  bars={[...record.recent].reverse().map((run) => ({
                    key: run.id,
                    value: run.durationMs,
                    className: RUN_STATUS[run.status].dot,
                    pulse: RUN_STATUS[run.status].spin || RUN_STATUS[run.status].pulse,
                    tooltip: `${RUN_STATUS[run.status].label}${run.duration ? ` · ${run.duration}` : ""}`,
                  }))}
                />
              </div>

              <div className="grid grid-cols-2 gap-x-8 gap-y-5 @lg/page:grid-cols-3">
                <Field label="Active version">
                  <span className="font-mono">{project.version != null ? `v${project.version}` : "—"}</span>
                </Field>
                <Field label="Environment">
                  <span className="capitalize">{record.environment}</span>
                </Field>
                <Field label="Last run">{record.lastRun ?? "Never"}</Field>
                <Field label="Runs · 24h">
                  <span className="font-mono">{record.runs24h}</span>
                </Field>
                <Field label="Success rate · 30d">
                  <span className="font-mono">{success}</span>
                </Field>
                <Field label="Team">{project.team}</Field>
              </div>
            </div>
          )}

          {tab === "versions" && (
            <div>
              <SectionHead
                title="Version history"
                description="Each frozen version of this project. Promote one to make it the live version."
              />
              <div className="flex flex-col px-1 py-1">
                {record.versions.map((v, i) => (
                  <div key={v.version} className="flex gap-3 px-4 py-3">
                    <div className="flex flex-col items-center pt-1">
                      <span className={cn("size-2.5 rounded-full border-2", v.active ? "border-primary bg-primary/10" : "border-border bg-card")} />
                      {i < record.versions.length - 1 && <span className="mt-1 w-px flex-1 bg-border" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[13px] font-semibold">v{v.version}</span>
                        {v.active && (
                          <span className="rounded-full border border-brand-500/30 bg-brand-500/10 px-2 py-px text-[10.5px] text-brand-soft-foreground">
                            Active
                          </span>
                        )}
                      </div>
                      <div className="mt-1 text-[11.5px] text-muted-foreground">{v.summary}</div>
                      <div className="mt-1 text-[11px] text-muted-foreground/70">{v.created}</div>
                      {canWrite && !v.active && (
                        <button
                          type="button"
                          disabled={pending}
                          className="mt-2 rounded-md border border-brand-500/30 bg-brand-500/[0.07] px-2.5 py-1 text-[11.5px] font-medium text-brand-soft-foreground transition-colors hover:bg-brand-500/10 disabled:opacity-50"
                        >
                          Promote to active
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "settings" && (
            <div className="flex flex-col gap-7 p-5">
              <div>
                <Eyebrow className="mb-2.5">Status</Eyebrow>
                <div className="flex items-center justify-between gap-5 rounded-lg border border-border/60 px-4 py-3.5">
                  <div>
                    <div className="text-[13px] font-medium">{paused ? "Project is paused" : "Project is live"}</div>
                    <div className="mt-0.5 text-[11.5px] text-muted-foreground">
                      {paused ? "No new runs start. Resume to start them again." : "New runs start on schedule and on request."}
                    </div>
                  </div>
                  {paused ? (
                    <button
                      type="button"
                      disabled={pending}
                      onClick={() => act(() => setPaused(false))}
                      className="flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-[12.5px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
                    >
                      <Play className="size-3.5" /> Resume
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={pending}
                      onClick={() => act(() => setPaused(true))}
                      className="flex shrink-0 items-center gap-1.5 rounded-lg border border-warning/30 bg-warning/[0.06] px-3.5 py-2 text-[12.5px] font-medium text-warning transition-colors hover:bg-warning/10 disabled:opacity-50"
                    >
                      <Pause className="size-3.5" /> Pause
                    </button>
                  )}
                </div>
              </div>

              <DangerZone
                title="Delete project"
                description="Its runs and versions go with it. This can't be undone."
                actionLabel="Delete"
                onAction={() => void deleteProject()}
                disabled={pending}
              />
            </div>
          )}
        </div>
      )}
      </div>
    </div>
  );
}

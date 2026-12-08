"use client";

import { Fragment, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { Copy, FolderKanban, Layers, MoreHorizontal, Plus, SearchX, Trash2, Users, Wrench } from "lucide-react";
import { toast } from "sonner";
import { useLinger } from "@/ui/hooks/use-linger";
import { useConfirm } from "@/ui/components/confirm-dialog";
import { CountPill } from "@/ui/components/count-pill";
import {
  DataTable,
  DataTableColumn,
  DataTableEmpty,
  DataTableHeader,
  DataTableRow,
  DataTableSection,
} from "@/ui/components/data-table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/ui/components/dropdown-menu";
import { FilterChip } from "@/ui/components/filter-chip";
import { IdentityTile } from "@/ui/components/identity-tile";
import { PageAction } from "@/ui/components/page-action";
import { PageHeader } from "@/ui/components/page-header";
import { SearchField } from "@/ui/components/search-field";
import { StatusBadge } from "@/ui/components/status-badge";
import type { Project, ProjectStatus } from "./sample-data";
import { PROJECT_STATUS, PROJECT_STATUS_ORDER } from "./status";

/** The row grid: name and state always; time from @2xl; shape from @4xl; the kebab last. */
const COLS =
  "grid-cols-[minmax(0,1fr)_128px_28px] @2xl/page:grid-cols-[minmax(0,1fr)_128px_96px_28px] @4xl/page:grid-cols-[minmax(0,1fr)_128px_180px_96px_28px]";

/** What a server action hands back. */
type ActionResult = { success: true } | { success: false; error: string };

/** The writes the page offers, injected so the page stays a client component over server actions. */
export interface ProjectActions {
  /** Copy one project; the copy arrives with the next refresh. */
  duplicate: (id: string) => Promise<ActionResult>;
  /** Delete one project for good. */
  remove: (id: string) => Promise<ActionResult>;
}

/** Props for {@link ProjectsPage}. */
export interface ProjectsPageProps {
  /** Every project the viewer can reach, fetched by the route. */
  initialProjects: Project[];
  /** Whether the viewer may create, duplicate and delete. */
  canWrite: boolean;
  actions: ProjectActions;
}

/**
 * The index-list pattern: a condensing header with a count, a description and the create action;
 * search and status chips pinned under it; one card table grouped by team, each row a link with a
 * hover-revealed menu; first-run and no-match bodies inside the same card.
 */
export function ProjectsPage({ initialProjects, canWrite, actions }: ProjectsPageProps) {
  const [projects, setProjects] = useState(initialProjects);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<ProjectStatus | "all">("all");
  const [acting, setActing] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const busy = useLinger(pending, { delay: 150, hold: 400 });
  const confirm = useConfirm();

  const present = PROJECT_STATUS_ORDER.filter((s) => projects.some((p) => p.status === s));
  const liveCount = projects.filter((p) => p.status === "live").length;

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter(
      (p) =>
        (status === "all" || p.status === status) &&
        (!needle || p.name.toLowerCase().includes(needle) || p.description.toLowerCase().includes(needle)),
    );
  }, [projects, query, status]);

  const groups = useMemo(() => {
    const byTeam = new Map<string, Project[]>();
    for (const p of filtered) byTeam.set(p.team, [...(byTeam.get(p.team) ?? []), p]);
    return [...byTeam.entries()].map(([team, rows]) => ({ team, rows }));
  }, [filtered]);

  const duplicate = (project: Project) => {
    setActing(project.id);
    startTransition(async () => {
      const result = await actions.duplicate(project.id);
      if (result.success) toast.success("Project duplicated");
      else toast.error(result.error);
    });
  };

  const remove = async (project: Project) => {
    const ok = await confirm({
      title: "Delete project",
      description: `"${project.name}" will be permanently deleted. This can't be undone.`,
      confirmLabel: "Delete",
      destructive: true,
    });
    if (!ok) return;
    setActing(project.id);
    startTransition(async () => {
      const result = await actions.remove(project.id);
      if (!result.success) {
        toast.error(result.error);
        return;
      }
      setProjects((prev) => prev.filter((p) => p.id !== project.id));
      toast.success("Project deleted");
    });
  };

  const clearFilters = () => {
    setQuery("");
    setStatus("all");
  };

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="Projects"
        count={projects.length > 0 ? projects.length : undefined}
        description="Everything your teams are building, and where each one stands."
        action={canWrite && <PageAction icon={Plus} href="/projects/new" linkComponent={Link}>New project</PageAction>}
        controls={
          projects.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
              <SearchField value={query} onChange={setQuery} placeholder="Search projects" />
              {present.length > 1 ? (
                <div role="group" aria-label="Filter by status" className="flex items-center gap-0.5">
                  <FilterChip label="All" count={projects.length} active={status === "all"} onClick={() => setStatus("all")} />
                  {present.map((s) => (
                    <FilterChip
                      key={s}
                      label={PROJECT_STATUS[s].label}
                      count={projects.filter((p) => p.status === s).length}
                      active={status === s}
                      onClick={() => setStatus(s)}
                    />
                  ))}
                </div>
              ) : (
                liveCount > 0 && (
                  <span className="flex items-center gap-1.5 text-[12px] text-muted-foreground/60">
                    <span className="size-1.5 rounded-full bg-brand-500" />
                    {liveCount} live
                  </span>
                )
              )}
            </div>
          )
        }
      />

      <DataTable cols={COLS} animate>
        <DataTableHeader pinned>
          <DataTableColumn>Project</DataTableColumn>
          <DataTableColumn>State</DataTableColumn>
          <DataTableColumn className="hidden @4xl/page:block">Shape</DataTableColumn>
          <DataTableColumn align="right" className="hidden @2xl/page:block">
            Updated
          </DataTableColumn>
          <DataTableColumn />
        </DataTableHeader>

        {projects.length === 0 ? (
          <DataTableEmpty className="py-16">
            <IdentityTile icon={FolderKanban} size="lg" className="mx-auto" />
            <p className="mt-4 text-[14px] font-medium text-foreground/80">No projects yet</p>
            <p className="mx-auto mt-1.5 max-w-[340px] text-[12.5px] leading-relaxed text-muted-foreground/60">
              {canWrite
                ? "Create your first project to start tracking work across your tools."
                : "No projects here yet. Ask an admin for the Builder role to create one."}
            </p>
            {canWrite && (
              <div className="mt-6 flex justify-center">
                <PageAction icon={Plus} href="/projects/new" linkComponent={Link}>
                  New project
                </PageAction>
              </div>
            )}
          </DataTableEmpty>
        ) : filtered.length === 0 ? (
          <DataTableEmpty>
            <SearchX className="mx-auto size-5 text-muted-foreground/30" strokeWidth={1.5} />
            <p className="mt-2.5 text-[13px] text-muted-foreground/70">No projects match your search.</p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-2 text-[12px] font-medium text-primary transition-colors hover:text-primary/80"
            >
              Clear filters
            </button>
          </DataTableEmpty>
        ) : (
          groups.map((group) => (
            <Fragment key={group.team}>
              {groups.length > 1 && (
                <DataTableSection>
                  <span className="flex items-center gap-2">
                    <Users className="size-3.5 text-muted-foreground/70" strokeWidth={1.75} />
                    <span className="text-foreground/80">{group.team}</span>
                  </span>
                  <CountPill className="px-1.5 py-0 text-[10px]">{group.rows.length}</CountPill>
                </DataTableSection>
              )}
              {group.rows.map((project) => {
                const state = PROJECT_STATUS[project.status];
                return (
                  <DataTableRow key={project.id} busy={busy && acting === project.id} className="group relative">
                    <Link href={`/projects/${project.id}`} aria-label={project.name} className="absolute inset-0" />

                    <span className="flex min-w-0 items-center gap-3">
                      <IdentityTile icon={FolderKanban} />
                      <span className="min-w-0">
                        <span className="block truncate text-[13px] font-medium text-foreground/90 transition-colors group-hover:text-foreground">
                          {project.name}
                        </span>
                        <span className="block truncate text-[12px] leading-snug text-muted-foreground/60">
                          {project.description.trim() || "No description yet."}
                        </span>
                      </span>
                    </span>

                    <span className="flex flex-col items-start gap-0.5">
                      <StatusBadge
                        status={{
                          ...state,
                          label: project.version == null ? "Not published" : `${state.label} · v${project.version}`,
                        }}
                      />
                      {project.draftAhead && (
                        <span className="pl-[15px] text-[10px] font-medium text-warning/80">your draft</span>
                      )}
                    </span>

                    <span className="hidden min-w-0 items-center gap-3 overflow-hidden @4xl/page:flex">
                      <span className="flex items-center gap-1 text-[11.5px] text-muted-foreground/70">
                        <Layers className="size-3 shrink-0 text-muted-foreground/45" strokeWidth={1.75} />
                        {project.steps} {project.steps === 1 ? "step" : "steps"}
                      </span>
                      {project.tools > 0 && (
                        <span className="flex items-center gap-1 text-[11.5px] text-muted-foreground/70">
                          <Wrench className="size-3 shrink-0 text-muted-foreground/45" strokeWidth={1.75} />
                          {project.tools} {project.tools === 1 ? "tool" : "tools"}
                        </span>
                      )}
                    </span>

                    <span className="hidden justify-end font-mono text-[11px] text-muted-foreground/50 tabular-nums @2xl/page:flex">
                      {project.updated}
                    </span>

                    <span className="flex justify-end">
                      {canWrite && (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button
                              type="button"
                              aria-label={`Actions for ${project.name}`}
                              className="relative z-10 rounded-md p-1 text-muted-foreground/40 opacity-0 transition-all group-hover:opacity-100 hover:bg-accent hover:text-foreground focus-visible:opacity-100 data-[state=open]:opacity-100"
                            >
                              <MoreHorizontal className="size-4" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onSelect={() => duplicate(project)}>
                              <Copy />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem variant="destructive" onSelect={() => void remove(project)}>
                              <Trash2 />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </span>
                  </DataTableRow>
                );
              })}
            </Fragment>
          ))
        )}
      </DataTable>
    </div>
  );
}

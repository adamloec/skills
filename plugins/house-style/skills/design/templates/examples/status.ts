import type { StatusStyle } from "@/ui/components/status-badge";
import type { ProjectStatus, RunStatus } from "./sample-data";

/** How each project status looks, everywhere a project's status appears. */
export const PROJECT_STATUS: Record<ProjectStatus, StatusStyle> = {
  live: {
    label: "Live",
    dot: "bg-brand-500",
    text: "text-brand-soft-foreground",
    chip: "border-brand-500/30 bg-brand-500/10 text-brand-soft-foreground",
  },
  paused: {
    label: "Paused",
    dot: "bg-warning",
    text: "text-warning",
    chip: "border-warning/30 bg-warning/10 text-warning",
  },
  draft: {
    label: "Draft",
    dot: "bg-muted-foreground",
    text: "text-muted-foreground",
    chip: "border-border bg-muted text-muted-foreground",
  },
};

/** The order statuses are listed in: filter chips, legends, grouped counts. */
export const PROJECT_STATUS_ORDER: ProjectStatus[] = ["live", "paused", "draft"];

/** How each run status looks, everywhere a run's status appears. */
export const RUN_STATUS: Record<RunStatus, StatusStyle> = {
  running: {
    label: "Running",
    dot: "bg-brand-300",
    text: "text-brand-soft-foreground",
    spin: true,
    chip: "border-brand-500/30 bg-brand-500/10 text-brand-soft-foreground",
  },
  waiting: {
    label: "Waiting for input",
    dot: "bg-warning",
    text: "text-warning",
    pulse: true,
    chip: "border-warning/30 bg-warning/10 text-warning",
  },
  completed: {
    label: "Completed",
    dot: "bg-brand-500",
    text: "text-foreground/80",
    chip: "border-brand-500/30 bg-brand-500/10 text-brand-soft-foreground",
  },
  failed: {
    label: "Failed",
    dot: "bg-destructive",
    text: "text-destructive",
    chip: "border-destructive/30 bg-destructive/10 text-destructive",
  },
  cancelled: {
    label: "Cancelled",
    dot: "bg-muted-foreground",
    text: "text-muted-foreground",
    chip: "border-border bg-muted text-muted-foreground",
  },
};

/** How each way a run can start is labelled in a row. */
export const RUN_TRIGGER: Record<"manual" | "schedule" | "api", { label: string; className: string }> = {
  manual: { label: "Manual", className: "bg-muted text-foreground/80" },
  schedule: { label: "Schedule", className: "bg-info/15 text-info" },
  api: { label: "API", className: "bg-brand-500/15 text-brand-soft-foreground" },
};

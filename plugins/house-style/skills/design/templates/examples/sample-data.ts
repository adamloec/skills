/**
 * The shapes and sample records the example pages render. In an app these are wire types from the
 * API, and times arrive as ISO strings formatted by the app's own clock-aware formatter; here they
 * are pre-formatted so the examples stay self-contained.
 */

/** Where a project stands. */
export type ProjectStatus = "live" | "paused" | "draft";

/** One project, as its list row needs it. */
export interface Project {
  id: string;
  name: string;
  /** One line; may be empty. */
  description: string;
  status: ProjectStatus;
  /** The version that is live, or the latest one when not live. Null before the first. */
  version: number | null;
  /** The team that owns it. */
  team: string;
  /** Whether the viewer holds unpublished changes of their own. */
  draftAhead: boolean;
  steps: number;
  tools: number;
  /** Relative time of the last change: "2h ago". */
  updated: string;
}

/** Where a run stands. */
export type RunStatus = "running" | "waiting" | "completed" | "failed" | "cancelled";

/** One finished or running execution, as a heartbeat bar or a table row needs it. */
export interface RunSummary {
  id: string;
  /** Short id, shown mono. */
  ref: string;
  project: string;
  status: RunStatus;
  /** Milliseconds, for the bar's height; null while running. */
  durationMs: number | null;
  /** Formatted duration. */
  duration: string | null;
  trigger: "manual" | "schedule" | "api";
  started: string;
}

/** A frozen version of the run's project. */
export interface ProjectVersion {
  version: number;
  summary: string;
  created: string;
  active: boolean;
}

/** One project, as its detail page needs it. */
export interface ProjectRecord {
  project: Project;
  environment: string;
  /** Runs started in the last 24 hours. */
  runs24h: number;
  /** Completed over attempted across 30 days; null with nothing attempted. */
  successRate: number | null;
  /** Relative time of the last run, or null before the first. */
  lastRun: string | null;
  /** The latest runs, newest first. */
  recent: RunSummary[];
  versions: ProjectVersion[];
}

/** The rollup a dashboard reads over its range. */
export interface ActivityTotals {
  runs: number;
  spend: string;
  /** 0 to 1, or null with nothing attempted. */
  successRate: number | null;
  p95: string;
  avg: string;
  running: number;
}

/** Sample projects across three teams and every status. */
export const SAMPLE_PROJECTS: Project[] = [
  { id: "p1", name: "Nightly import", description: "Pulls yesterday's orders and reconciles them against the ledger.", status: "live", version: 14, team: "Data team", draftAhead: true, steps: 6, tools: 2, updated: "2h ago" },
  { id: "p2", name: "Churn report", description: "Weekly accounts at risk, ranked by spend.", status: "paused", version: 3, team: "Data team", draftAhead: false, steps: 3, tools: 0, updated: "1d ago" },
  { id: "p3", name: "Invoice triage", description: "", status: "draft", version: null, team: "Finance", draftAhead: false, steps: 2, tools: 1, updated: "3d ago" },
  { id: "p4", name: "Vendor sync", description: "Keeps the vendor list in step with procurement.", status: "live", version: 8, team: "Finance", draftAhead: false, steps: 4, tools: 3, updated: "5h ago" },
  { id: "p5", name: "Support digest", description: "Summarises yesterday's tickets for the morning stand-up.", status: "live", version: 21, team: "Support", draftAhead: false, steps: 5, tools: 2, updated: "just now" },
  { id: "p6", name: "Escalation router", description: "Routes urgent tickets to whoever is on call.", status: "draft", version: 2, team: "Support", draftAhead: false, steps: 7, tools: 4, updated: "2w ago" },
];

/** Sample runs, newest first: one in flight, one waiting, a failure among completions. */
export const SAMPLE_RUNS: RunSummary[] = Array.from({ length: 28 }, (_, i) => {
  const status: RunStatus = i === 0 ? "running" : i === 1 ? "waiting" : i % 9 === 5 ? "failed" : i === 12 ? "cancelled" : "completed";
  const ms = status === "completed" || status === "failed" ? 2400 + ((i * 7919) % 5200) : null;
  return {
    id: `run-${i}`,
    ref: `r-${(0x4a10 + i * 37).toString(16)}`,
    project: SAMPLE_PROJECTS[i % SAMPLE_PROJECTS.length].name,
    status,
    durationMs: ms,
    duration: ms == null ? null : `${(ms / 1000).toFixed(1)}s`,
    trigger: i % 5 === 0 ? "manual" : i % 7 === 3 ? "api" : "schedule",
    started: i === 0 ? "just now" : i < 6 ? `${i * 9}m ago` : `${i - 4}h ago`,
  };
});

/** A sample live project with a run in flight and three versions. */
export const SAMPLE_PROJECT_RECORD: ProjectRecord = {
  project: SAMPLE_PROJECTS[0],
  environment: "production",
  runs24h: 48,
  successRate: 0.96,
  lastRun: "just now",
  recent: SAMPLE_RUNS.map((run) => ({ ...run, project: SAMPLE_PROJECTS[0].name })),
  versions: [
    { version: 14, summary: "Match on invoice number before amount", created: "2d ago", active: true },
    { version: 13, summary: "Skip refunds older than 90 days", created: "1w ago", active: false },
    { version: 12, summary: "First version with currency normalisation", created: "3w ago", active: false },
  ],
};

/** One day of the activity chart. */
export interface DailyRuns {
  /** Short day label: "Mar 4". */
  day: string;
  completed: number;
  failed: number;
}

/** Thirty days of sample activity, oldest first. */
export const SAMPLE_DAILY: DailyRuns[] = Array.from({ length: 30 }, (_, i) => ({
  day: `Mar ${i + 1}`,
  completed: 40 + ((i * 37) % 31) + (i % 7 === 5 || i % 7 === 6 ? -22 : 0),
  failed: (i * 13) % 5 === 0 ? 6 : (i * 7) % 4,
}));

/** Sample totals for the activity dashboard. */
export const SAMPLE_TOTALS: ActivityTotals = {
  runs: 1842,
  spend: "$214.60",
  successRate: 0.962,
  p95: "8.4s",
  avg: "3.1s",
  running: 3,
};

/** Where a chat stands, for the mark at the end of its sidebar row. */
export type ChatState = "idle" | "working" | "waiting" | "failed" | "finished";

/** One chat as its sidebar row needs it. */
export interface ChatListEntry {
  id: string;
  title: string;
  state: ChatState;
  /** A turn ended while the chat was not on screen. */
  unread: boolean;
  pinned: boolean;
  /** The day group it files under, in the viewer's time zone. */
  day: "Today" | "Yesterday" | "Previous 7 days";
}

/** Sample chats for the sidebar: one working, one waiting, unseen outcomes, pinned and dated. */
export const SAMPLE_CHATS: ChatListEntry[] = [
  { id: "c1", title: "Fix the nightly import", state: "waiting", unread: false, pinned: true, day: "Today" },
  { id: "c2", title: "Weekly churn summary", state: "idle", unread: false, pinned: true, day: "Today" },
  { id: "c3", title: "Draft vendor onboarding steps", state: "working", unread: false, pinned: false, day: "Today" },
  { id: "c4", title: "Why did invoices spike on Monday?", state: "finished", unread: true, pinned: false, day: "Today" },
  { id: "c5", title: "Escalation routing rules", state: "failed", unread: true, pinned: false, day: "Yesterday" },
  { id: "c6", title: "Clean up duplicate vendors", state: "idle", unread: false, pinned: false, day: "Yesterday" },
  { id: "c7", title: "Support digest format", state: "idle", unread: false, pinned: false, day: "Previous 7 days" },
];

# Patterns

Page anatomies, top to bottom. Each names its finished example where one ships in
`templates/examples/`.

## Index list

The home of a collection of records: projects, runs, reports. Example: `projects-page.tsx`.

```
Projects (24)                                               [Owner ▾] [+ New project]
Everything your team is building, and where each one stands.
⌕ Search projects                                 All 24  Live 9  Paused 3  Draft 12
┌───────────────────────────────────────────────────────────────────────────────────┐
│ PROJECT                          STATE            SHAPE                UPDATED     │
│ ▸ Data team  (8)                                                                  │  ← section strip
│ [■] Nightly import               ● Live · v14     ▤ 6 steps ⚙ 2 tools   2h ago  ⋯ │
│     Pulls yesterday's orders…      your draft                                     │
│ [■] Churn report                 ● Paused · v3    ▤ 3 steps             1d ago  ⋯ │
└───────────────────────────────────────────────────────────────────────────────────┘
```

1. `PageHeader`: title, `count` (omitted at zero), one-sentence `description`, `action` = the
   create action (plus a scope filter to its left when the list spans owners).
2. `controls` — only when there is something to filter: `SearchField` on the left; `FilterChip`s on
   the right, one per status present, each with its count, "All" first. With a single status
   present, a one-line summary ("9 live") replaces the chips.
3. `DataTable cols={COLS} animate` with a pinned header when the table is the page's main list.
4. Group rows under `DataTableSection` strips only when there is more than one group.
5. Rows follow the row anatomy (`references/components.md`): identity tile + name + sub-line,
   status + sub-status, facts, mono time, kebab.
6. Bodies, in order: first run → no matches → rows (see "States").
7. Row actions: kebab → Duplicate, Share, separator, Delete (destructive, confirmed). The acting
   row goes `busy`; the result is a toast.

Filtering, search and grouping happen on what the page already holds; a server-paged list
(`DataTableFooter` + `Pagination`) re-queries instead, and its counts come from the server's
totals, not the visible page.

## Catalog

Browsing kinds of things to set up (integrations, templates, models), many of which are not in use
yet.

1. `PageHeader` with `controls` = `UnderlineTabs` (or category chips) + `SearchField`, the
   create action in the tab bar's `right` slot so it stays reachable.
2. The body is shelves: per category, a heading (`text-[11px] font-medium uppercase tracking-wider
   text-muted-foreground/70` + mono count) over a card grid (`references/components.md`, "Catalog
   card"). Within a shelf: in-use first, then alphabetical.
3. In-use cards are solid with a standing mark (dots per connection, or the one that needs the
   person named in place of the count); unused cards are dashed and quieter.
4. Opening a card opens its side panel over the page; the address carries `?type=<id>` via
   `history.replaceState`, so the page does not refetch.
5. No matches across all shelves: a `rounded-2xl border border-border/60 bg-card/40 py-12
   text-center` box with the no-match body.

## Detail

One record. Example: `project-detail.tsx`.

1. `DetailHeader`: `back` names the list ("All projects"), `tile` the kind's `DetailTile`, `title`,
   `status` as a pill, `meta` the facts in reading order (who, where, version, volume, outcome,
   last activity), `actions` on the card's right, `controls` the tab bar.
2. An inline alert (`role="alert"`) grows in under the header when an action on this page fails.
   Never route a failure to an error page. Wrap the alert's `Reveal` and the tab body in one
   element, with the spacing on the `Reveal` (`pb-5`), so a closed alert takes no gap.
3. Tabs: Overview first, then lists (with counts), then Settings last and only for people who can
   change it. Tab state is local unless a tab must survive a reload, in which case it is a query
   parameter.
4. A tab's body is either one card (`overflow-hidden rounded-xl border border-border/60 bg-card`)
   or, for a list tab, a lead line + the table:
   - **Overview**: `flex flex-col gap-7 p-5`. Sections each open with an `Eyebrow`: "Recent
     activity" (sparkbars), the facts as a `Field` grid (`grid-cols-2 gap-x-8 gap-y-5
     @lg/page:grid-cols-3`), "Structure" (a preview well `rounded-xl border border-border/60
     bg-background/40` with an optional 320px side rail at `@4xl/page:`).
   - **A list tab**: a lead line (`text-[12.5px] text-muted-foreground`) with an outbound link on
     the right ("Open in Activity →"), then a `DataTable` with its own filter chips and pagination.
   - **History**: `SectionHead` ("Version history" + one line) then a timeline.
   - **Settings**: `flex flex-col gap-7 p-5`: an `Eyebrow` per section, setting rows with one tinted
     button each, and `DangerZone` last.
5. Disabled controls explain themselves in a tooltip or in the setting row's line; they are not
   hidden from people who can see the page.

## Dashboard

An overview of activity over a range. Example: `activity-page.tsx`.

1. `PageHeader` with the range picker in `action` and the key figures in `condensed`, so they stay
   in view once the header condenses.
2. Stat row: `grid grid-cols-2 gap-3.5 @4xl/page:grid-cols-5` of `StatTile`s — volume, spend,
   success rate (with a `MeterBar`), p95 latency (avg as the sub line), active now (a pulsing dot +
   "running").
3. Trends: `grid gap-4 @4xl/page:grid-cols-3` of `ChartCard`s, 140px tall, one compact row so it
   reads as a header above the list, not a wall. Charts that would slide under the bar fold away
   into sparklines in the bar instead.
4. The table: filter chips + search pinned, header pinned, server-paged.
5. A range with nothing in it shows one `EmptyState` in place of tiles, charts and table — not
   five empty widgets.

## Settings

A dialog over whatever page is open, addressed by `?settings=<panel>`. Fill layout inside:

1. Left: the settings nav (`w-[188px]`), groups such as Account / Organization, scrolling on its
   own.
2. Right: the panel. It opens exactly like an index page header — 22px title, optional count pill,
   13.5px description, a primary `PanelAction` — then `space-y-5` of content.
3. Fields use uppercase `FieldLabel`s; edits accumulate and save through an inline save bar at the
   end of the content (`flex items-center justify-end gap-3 border-t border-border/40 pt-4`): an
   error at `text-[12px] text-destructive`, a "Saved" confirmation with a check in
   `text-primary`, and the button `rounded-lg bg-primary px-5 py-2 text-[13px] font-semibold`,
   disabled (`bg-accent text-muted-foreground`) until something changed. "Saving…" while in flight.
4. People and access panels are tables like any list.

## Forms

- **A short create or edit** (a name, a few fields): a `Modal`. Header with the kind's icon chip,
  title ("New project") and a one-line description; body `space-y-4` of form fields; footer ghost
  "Cancel" + primary action labelled with the verb ("Create project"), pending label "Creating…".
- **A long form, or one you consult while looking at the page**: a side panel, same chrome.
- **A choice of owner or scope** sits at the top of the form as a picker with one-line rows.
- Validate on submit, show the error under its field, keep the dialog open on failure, close it and
  toast on success, then navigate to the new thing if it has a page.
- Never a full-page form route for something that fits a modal.

## Chat

The conversation surface has its own reference: `references/chat.md`, with the full example in
`templates/examples/chat-page.tsx`.

## Notice

A page with something to tell rather than something to do (no access, setup needed, not found):
centred in the column, `NoticeCard`: `rounded-xl border border-border bg-card p-8 text-center`,
a `size-11 rounded-full bg-muted/50` icon, an optional eyebrow (`text-[10px] font-medium uppercase
tracking-[0.08em] text-muted-foreground/60`), a 15px title, a 12.5px description `max-w-xs`, a
quieter hint at 11.5px `/60`, then the ways out. A 404 is the product mark at 40% opacity, "Page not
found", one line, and two links: the primary one filled, the other outlined.

## States

Every list, card and page has all of these. Design them before the happy path.

| State | Looks like |
|---|---|
| **First run** — nothing exists yet | inside the same card the rows will fill (so the page previews its structure): the kind's large tile `size-12 rounded-xl`, a 14px `font-medium text-foreground/80` "No projects yet", one line at `text-[12.5px] leading-relaxed text-muted-foreground/60 max-w-[340px]` saying how to start, and the create action `mt-6`. For someone who cannot create, the line says who can and the action is absent |
| **No matches** — filters hide everything | `SearchX mx-auto size-5 text-muted-foreground/30 strokeWidth 1.5`, "No projects match your search." at `mt-2.5 text-[13px] text-muted-foreground/70`, and "Clear filters" (`mt-2 text-[12px] font-medium text-primary`) that resets search and chips together |
| **Loading a route** | nothing new: the page on screen stays until the next is ready, then crossfades to it (`PageTransition`). No route `loading.tsx`, no skeleton rows on navigation |
| **Loading a panel** | a `Skeleton` or a centred `min-h-[280px]` loader inside the panel only |
| **Pending** | the row (`busy`) or the button that acted ("Saving…", disabled), shown only once the action has run 150ms and held 400ms after it ends (`useLinger`) — never a dimmed page |
| **Live** | in-flight rows spin or pulse; figures that change count and settle; the list keeps its order until the viewer acts |
| **Failed action** | inline alert under the header, or the field's error line, or a toast for a row action |
| **Failed read** | auxiliary data degrades to empty and the page still renders; a failed read of the page's own subject shows a compact `EmptyState` ("Couldn't open this run", a line saying nothing is lost, an outline "Try again") |
| **Destructive** | confirm dialog with the thing's name in quotes and what cannot be undone; then the row leaves with a toast |
| **Not allowed** | the control renders disabled with a tooltip saying why and who can; a control that could do nothing for anyone is not rendered |
| **Too narrow** | columns drop by container query, from the right-most descriptive column inwards; the name and status columns never drop |

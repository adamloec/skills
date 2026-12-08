# Components

Every component a page is built from. Files marked ✓ ship in `templates/ui/components/` (chat
pieces in `components/chat/`); the rest are recipes to build into `ui` the first time a page needs
them, exactly as written here. Alongside them: `hooks/use-linger.ts`, `hooks/use-list-motion.ts`,
`hooks/use-scroll-frame.ts`, `motion.ts` (`motionTiming`, `glideFrom`), `link.ts`
(`LinkComponent`, how ui takes the router's link without importing it) and `utils.ts` (`cn`).

## Actions

### Button ✓ `button.tsx`

`cva` recipe, `data-slot="button"`, `asChild` for links. Base: `inline-flex items-center
justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all
focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-50`, icons `size-4`.

| Variant | Classes | Use |
|---|---|---|
| `default` | `bg-primary text-primary-foreground hover:bg-primary/90` | a form's submit |
| `outline` | `border bg-background shadow-xs hover:bg-accent` | secondary actions, "Try again" |
| `secondary` | `bg-secondary hover:bg-secondary/80` | rare |
| `ghost` | `hover:bg-accent` | icon buttons, Cancel |
| `destructive` | `bg-destructive text-white hover:bg-destructive/90` | the confirm button of a destructive dialog |
| `link` | `text-primary underline-offset-4 hover:underline` | inline |

Sizes: `default` h-9, `sm` h-8, `xs` h-6 (`text-xs`), `lg` h-10, `icon` size-9, `icon-sm` size-8,
`icon-xs` size-6.

### PageAction ✓ `page-action.tsx`

The page's one primary action in a header: `group flex items-center gap-2 rounded-lg bg-primary
px-4 py-2 text-[13px] font-semibold text-primary-foreground shadow-sm hover:bg-primary/90`. A
leading `size-3.5` glyph; a `Plus` turns `group-hover:rotate-90`. Renders a link with `href`, a
button otherwise. One per page.

### Tinted buttons (recipe)

In-card actions that carry a meaning: `flex items-center gap-1.5 rounded-lg border px-3.5 py-2
text-[12.5px] font-medium` +

| Meaning | Classes |
|---|---|
| brand ("Promote to active") | `border-brand-500/30 bg-brand-500/[0.07] text-brand-soft-foreground hover:bg-brand-500/10` (`rounded-md px-2.5 py-1 text-[11.5px]` when small) |
| warning ("Pause") | `border-warning/30 bg-warning/[0.06] text-warning hover:bg-warning/10` |
| destructive ("Archive") | `border-destructive/30 text-destructive/90 hover:bg-destructive/10` |
| primary ("Resume") | `bg-primary px-3.5 py-2 text-[12.5px] font-semibold text-primary-foreground` |

### Quiet text action (recipe)

"Clear filters", "Open in …": `text-[12px] font-medium text-primary hover:text-primary/80`; an
outbound link inside a card reads `text-[11.5px] text-brand-soft-foreground hover:underline` and
ends in "→".

### IconAction ✓ `icon-action.tsx`

A `size-7 rounded-md` ghost button holding a `size-3.5` glyph, named by its tooltip: copy, edit,
retry under a message; small tools in a card's header.

### Kebab (recipe)

Row and card actions: `relative z-10 rounded-md p-1 text-muted-foreground/40 opacity-0
transition-all hover:bg-accent hover:text-foreground group-hover:opacity-100
focus-visible:opacity-100 data-[state=open]:opacity-100`, a `MoreHorizontal size-4`, opening a
`DropdownMenu` aligned `end`. The row is the `group`.

## Status and counts

### StatusBadge + StatusDot ✓ `status-badge.tsx`

The caller owns the taxonomy; the badge renders a `StatusStyle`:

```ts
interface StatusStyle { label: string; dot: string; text: string; spin?: boolean; pulse?: boolean; chip?: string }
```

- Row form: `inline-flex items-center gap-2`, a `size-[7px] rounded-full` dot (or a `Loader2 size-3
  animate-spin text-brand-soft-foreground` when `spin`), label `text-[12.5px] font-medium` in
  `text`.
- Pill form (`pill`): `inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1` + `chip`,
  a `size-1.5` dot, label `text-[10.5px] font-medium tracking-wide`. For a status alone in a header
  or beside a row's name.
- A change of status fades the new one in (`animate-fade-in`, keyed on the label).

Each domain declares one map, and nothing else decides a status's look:

```ts
export const RUN_STATUS: Record<RunStatus, StatusStyle> = {
  running:   { label: "Running",   dot: "bg-brand-300", text: "text-brand-soft-foreground", spin: true,
               chip: "border-brand-500/30 bg-brand-500/10 text-brand-soft-foreground" },
  waiting:   { label: "Waiting for input", dot: "bg-warning", text: "text-warning", pulse: true,
               chip: "border-warning/30 bg-warning/10 text-warning" },
  completed: { label: "Completed", dot: "bg-brand-500", text: "text-foreground/80",
               chip: "border-brand-500/30 bg-brand-500/10 text-brand-soft-foreground" },
  failed:    { label: "Failed",    dot: "bg-destructive", text: "text-destructive",
               chip: "border-destructive/30 bg-destructive/10 text-destructive" },
  cancelled: { label: "Cancelled", dot: "bg-muted-foreground", text: "text-muted-foreground",
               chip: "border-border bg-muted text-muted-foreground" },
};
```

A sub-status line may sit under a row's status, indented to the label (`pl-[15px] text-[10px]
font-medium`), in `text-warning/80` when it needs the person, else `text-muted-foreground/70`.

### CountPill ✓ `count-pill.tsx`

`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px]`, the number
`font-mono tabular-nums`, an optional word after it at `text-[10.5px] font-medium` ("3 to review").
Tones: neutral `border-border bg-accent/40 text-muted-foreground`, warning (waits on the person),
info (in flight). Inside a section strip shrink it: `px-1.5 py-0 text-[10px]`.

### FilterChip ✓ `filter-chip.tsx`

Controlled toggle: `flex h-7 items-center gap-1.5 rounded-md px-2.5 text-[12px] font-medium`.
Active `bg-accent text-foreground`; idle `text-muted-foreground/60 hover:bg-accent/50
hover:text-foreground/80`. Optional leading `size-1.5` tone dot; optional mono count
`text-[10px]` at `/70` active, `/40` idle. Chips sit in a `flex items-center gap-0.5` group with
`role="group"` and an `aria-label`. Show the chips only when more than one value is present;
otherwise show a one-line summary (`size-1.5` dot + "9 live" in `text-[12px]
text-muted-foreground/60`).

### Legend (recipe)

`flex items-center gap-4 text-xs text-muted-foreground`, each item a `size-[7px] rounded-full` dot
+ "12 live". Sits at the right of a control bar.

### Mini chips (recipe)

- Version: `rounded-md border border-border px-1.5 py-px font-mono text-[10.5px] text-muted-foreground`
  → `v14`.
- Kind/source: `inline-flex items-center rounded-md px-2 py-[3px] text-[11px] font-medium` +
  `bg-muted text-foreground/80` (neutral), `bg-info/15 text-info`, `bg-brand-500/15
  text-brand-soft-foreground`.
- Tag: `rounded border border-border/60 px-1.5 text-[10px] font-medium leading-4
  text-muted-foreground/80` → "Custom".
- Upgrade/attention: `flex items-center gap-1 rounded-full border border-warning/30 bg-warning/10
  px-2 py-0.5 text-[10.5px] font-medium text-warning` with a `size-3` glyph.

## Structure

### Eyebrow ✓ `eyebrow.tsx`

The section label above a block: `text-[11px] font-semibold uppercase tracking-wider
text-muted-foreground/60`, placed with `mb-2.5`.

### Field ✓ `field.tsx`

A fact in a definition grid: label `text-[11px] uppercase tracking-wider text-muted-foreground/55`,
value `mt-1 text-[13px] text-foreground/90` (mono for figures). Grid:
`grid grid-cols-2 gap-x-8 gap-y-5 @lg/page:grid-cols-3`.

### MetaLine ✓ `meta-line.tsx`

Facts as one line, dot-separated, empty items dropped: `flex flex-wrap items-center gap-x-2
gap-y-1 text-[12px] text-muted-foreground`, separators `·` in `text-muted-foreground/40`.

### SectionHead ✓ `section-head.tsx`

The head of a list inside a card: `flex items-start justify-between gap-4 border-b
border-border/50 px-5 py-3.5`; title `text-[13px] font-semibold`, description `mt-0.5 text-[12px]
text-muted-foreground`, an action on the right.

### Card (recipe)

There is no generic padded `Card` in pages. A block is one of: the tab-body card (`overflow-hidden
rounded-xl border border-border/60 bg-card`, body `p-5`), a `DataTable`, a `StatTile`, a catalog
card, a `ChartCard`, or a setting row (`rounded-lg border border-border/60 px-4 py-3.5`).

### Setting row (recipe)

One thing that can be changed, stated and offered: `flex items-center justify-between gap-5
rounded-lg border border-border/60 px-4 py-3.5`; left a title `text-[13px] font-medium` and a line
`mt-0.5 text-[11.5px] text-muted-foreground`; right one tinted button. `DangerZone` is this row
under an "Danger zone" eyebrow.

### DangerZone ✓ `danger-zone.tsx`

The last section of a detail page or settings tab. `Eyebrow` "Danger zone", then a setting row
whose button is `rounded-lg border border-destructive/30 px-3.5 py-2 text-[12.5px] font-medium
text-destructive/90 hover:bg-destructive/10`. `onAction` opens a confirm.

### Alert (recipe)

Inline failure of an action on this page: `flex items-start gap-2.5 rounded-lg border
border-destructive/30 bg-destructive/[0.06] px-4 py-3 text-[12.5px] text-destructive/90` with an
`AlertTriangle mt-px size-4`, `role="alert"`. A neutral note in a card: `rounded-lg border
border-border/60 bg-accent/40 px-3.5 py-2.5 text-[11.5px] text-muted-foreground`.

## Headers and navigation

### PageHeader ✓ `page-header.tsx`, DetailHeader ✓ `detail-header.tsx`

See `references/layout.md`. Built on `CondenseHeader` ✓ `condense-header.tsx` and `PageControls`
✓ `page-controls.tsx`. Detail pieces: `DetailTile` ✓, `BackLink` ✓, `MetaLine` ✓.

### UnderlineTabs ✓ `underline-tabs.tsx`

`relative flex items-center gap-1 border-b border-border`, `role="tablist"`. Tab: `px-3 py-2.5
text-[13px] font-medium`, active `text-foreground`, idle `text-muted-foreground
hover:text-foreground/80`; optional mono count `text-[11px]` at `/70` active, `/40` idle. One
underline (`h-0.5 rounded-full bg-brand-400`, inset 8px from the tab's sides, sitting on the
baseline at `-bottom-px`) slides between tabs on `duration-base`. A `right` slot holds an action.
Tabs are controlled; a tab with nothing behind it shows no count, not "0".

### SegmentedControl ✓ `segmented-control.tsx`

Two to four short, always-visible choices: track `inline-flex gap-0.5 rounded-[7px] border
border-border bg-background/60 p-0.5`; option `h-6 rounded-[5px] px-2.5 text-[12px] font-medium`,
selected `bg-accent text-foreground shadow-sm`, idle `text-muted-foreground
hover:text-foreground/85`.

### SearchField ✓ `search-field.tsx`

Borderless inline search: `Search size-4 text-muted-foreground/40` (→ `/70` on focus), input
`w-48 bg-transparent py-1 pl-2 text-[13px] placeholder:text-muted-foreground/40 outline-none
transition-[width] duration-base focus:w-60`, a clear `X size-3.5` once there is text. It sits at
the left of a control bar. Placeholder "Search projects" doubles as its accessible name.

### Pagination (recipe)

Inside a `DataTableFooter`: `flex items-center justify-center gap-5`, ghost prev/next buttons, and
"Page **3**" in `font-mono text-[11px] tabular-nums text-muted-foreground` with the number at
`text-foreground/80`. Keyset paging: previous/next only, no page count.

### Sidebar ✓ `sidebar.tsx`, ShellMain + ShellFooter ✓ `shell-main.tsx`, AppFooter ✓ `app-footer.tsx`

The frame. See `references/layout.md`. `SIDEBAR_ROW` is the shared row shape for anything else that
sits in the sidebar's navigation.

### Settings nav (recipe)

Group label `px-2.5 pb-2 text-[10px] font-semibold uppercase tracking-[0.1em]
text-muted-foreground/50`; items `flex items-center gap-2.5 rounded-md px-2.5 py-[7px] text-[13px]`
with `size-3.5` icons, active `bg-primary/10 font-medium text-primary`, idle
`text-muted-foreground hover:bg-accent/50 hover:text-foreground/90`; groups `mb-6`, items
`space-y-px`, the column `w-[188px]`.

## Lists

### DataTable ✓ `data-table.tsx`

A bordered card laid out by one CSS grid. Because rows are not `<tr>`, a row can be a link or a
button.

| Part | Recipe |
|---|---|
| `DataTable cols animate?` | `overflow-clip rounded-xl border border-border/60 bg-card`; `cols` is the grid class, passed to every row by context; `animate` eases rows in, out and into new places for a list that changes under the viewer |
| `DataTableHeader pinned?` | `grid items-center gap-3 border-b border-border/50 px-4 py-2.5`; `pinned` sticks it under the page's pinned controls with a `bg-card` fill |
| `DataTableColumn align?` | `text-[10.5px] font-semibold uppercase tracking-wide text-muted-foreground/60`; `align="right"` for figures and times |
| `DataTableRow asChild? busy?` | `grid w-full items-center gap-3 border-b border-border/40 px-4 py-3 text-left transition-colors last:border-0 hover:bg-foreground/[0.025]`; `busy` fades its cells to 50% and stops clicks |
| `DataTableSection` | a full-width strip: `flex items-center gap-2 border-b border-border/40 bg-muted/30 px-4 py-2 text-[11px] font-medium tracking-wide text-muted-foreground` — a `size-3.5` glyph, the group name in `text-foreground/80`, a small `CountPill` |
| `DataTableEmpty` | `px-4 py-12 text-center text-sm text-muted-foreground`; holds the first-run or no-match body |
| `DataTableFooter` | `border-t border-border/50 px-4 py-2.5`, usually `Pagination` |

The grid lives in a constant beside the page, as a literal so Tailwind generates it:

```ts
const COLS =
  "grid-cols-[minmax(0,1fr)_128px_28px] @2xl/page:grid-cols-[minmax(0,1fr)_128px_96px_28px] @4xl/page:grid-cols-[minmax(0,1fr)_128px_180px_96px_28px]";
```

The first column is always `minmax(0,1fr)`; the rest are fixed widths sized to their content (a
status 104–128px, a time 84–96px, a kebab 28px). A column that appears later carries `hidden
@2xl/page:block` (or `flex`) on both its label and its cells.

### Row anatomy (recipe)

```
[tile]  Name of the thing  (shared)        ● Live · v3        3 steps · 2 tools      2h ago   ⋯
        One-line description, truncated     your draft
```

| Cell | Recipe |
|---|---|
| name | `flex min-w-0 items-center gap-3`: identity tile `size-9`, then a two-line block — name `truncate text-[13px] font-medium text-foreground/90 group-hover:text-foreground`, sub-line `block truncate text-[12px] leading-snug text-muted-foreground/60` (a fallback like "No description yet." when empty) |
| status | `flex flex-col items-start gap-0.5`: `StatusBadge`, then an optional sub-status line |
| facts | `flex min-w-0 items-center gap-3 overflow-hidden`: small facts `text-[11.5px] text-muted-foreground/70`, each with a `size-3 text-muted-foreground/45` glyph |
| figure | `font-mono text-[12.5px] text-foreground/80`; turns `text-warning` past a threshold |
| plain value | `truncate text-[12.5px] text-muted-foreground` (or `text-foreground/80`) |
| time | `text-right font-mono text-[11px] tabular-nums text-muted-foreground/50` (relative: "2h ago") |
| actions | `flex justify-end`: the kebab |

A whole-row link that also holds a kebab uses a stretched link: the row is `group relative`, its
first child `<Link className="absolute inset-0" aria-label={name} />`, and interactive children
sit above it with `relative z-10`. A row with no inner controls is the link itself
(`DataTableRow asChild`).

### IdentityTile ✓ `identity-tile.tsx`

A kind's glyph in its tinted square: `size-9 rounded-lg` (`md`, a list row) or `size-12 rounded-xl`
(`lg`, an empty state), tone `brand` or `violet`. See `references/foundations.md`, "Identity tiles".

### Catalog card (recipe)

For browsing kinds of things (integrations, templates), not records:

```
┌────────────────────────────────────────┐
│ [■] Name               ●●● 3 connected │
│ Two lines of description, clamped so    │
│ every card is the same height.          │
│ ─────────────────────────────────────── │
│ 12 tools · OAuth                   View │
└────────────────────────────────────────┘
```

`group relative flex min-w-0 flex-col gap-2.5 rounded-xl border px-4 py-3.5 transition-all
hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md`; set up: `border-border/60 bg-card
shadow-sm`; not set up: `border-dashed border-border/70 bg-card/45`. Name `truncate text-[13.5px]
font-semibold`; description `line-clamp-2 min-h-9 text-[12.5px] leading-[1.45]
text-muted-foreground/80`; footer `mt-auto flex items-center justify-between gap-3 border-t
border-border/40 pt-2.5` with a mono summary `text-[11.5px] text-muted-foreground/70` and a "View"
that fades in on hover (`text-[12px] font-medium text-primary opacity-0 group-hover:opacity-100`).
The whole card is a stretched button. Grid: `grid grid-cols-1 gap-2 @2xl/page:grid-cols-2
@4xl/page:grid-cols-3`, under shelf headings (`text-[11px] font-medium uppercase tracking-wider
text-muted-foreground/70` + a mono count at `/50`).

### Timeline (recipe)

A history inside a card: each entry `flex gap-3 px-4 py-3`; a rail of `size-2.5 rounded-full
border-2` nodes (`border-primary bg-primary/10` for the current one, `border-border bg-card`
otherwise) joined by `mt-1 w-px flex-1 bg-border`; title `font-mono text-[13px] font-semibold`
("v14") + an "Active" chip; a summary line `mt-1 text-[11.5px] text-muted-foreground`; a time
`mt-1 text-[11px] text-muted-foreground/70`; an optional small tinted action.

## Figures

### StatTile ✓ `stat-tile.tsx`

`rounded-xl border border-border/60 bg-card p-4`; label `text-[12.5px] font-medium
text-muted-foreground`; optional delta pill top-right `rounded-full px-2 py-0.5 font-mono
text-[11px] font-semibold` in `bg-success/10 text-success` (good) or `bg-destructive/10
text-destructive` (bad) — good/bad is decided by meaning, not direction; value `mt-3 font-mono
text-2xl font-semibold tracking-tight`; then a slot (a `MeterBar mt-3 h-1`, a live line) and a sub
line `mt-1.5 text-[11px] text-muted-foreground/70`. A numeric value counts up and settles.

### StatItem ✓ `stat-item.tsx`

A tile without the card, for header rows: label `text-[11px] uppercase tracking-wide
text-muted-foreground/60`, value `mt-0.5 font-mono text-[15px] font-semibold tracking-tight
text-foreground/90`.

### MeterBar ✓ `meter-bar.tsx`

`flex h-1.5 w-full overflow-hidden rounded-full bg-accent` (track `bg-muted` inside a tile), fill
`bg-brand-500`; single value or stacked segments. Grows from empty when it first appears, glides
between values on `duration-slow`.

### Sparkbars ✓ `sparkbars.tsx`

Activity heartbeat, one bar per event: frame `flex h-16 items-end gap-[3px] rounded-lg border
border-border/50 bg-background/40 px-3 py-2.5`; bar `w-[5px] rounded-sm` colored by its status's
`dot`, height by magnitude (min 20%), pulsing while in flight, each with a tooltip ("Completed ·
4.2s"). Empty: the same frame dashed with "No runs yet." centred at `text-[12px]`.

### ChartCard ✓ `chart-card.tsx`, charts (recipe)

Recharts behind its own entry point. `ChartCard`: `rounded-xl border border-border bg-card/40 p-4`,
title `text-[13px] font-semibold tracking-tight text-foreground/90`, subtitle `mt-0.5 text-[11px]
text-muted-foreground` ("Daily · last 30 days"), a right slot for a legend. Inside: area trends with
a 2px stroke over a soft gradient, or stacked bars colored like the status dots; gridlines
horizontal only at `muted-foreground` 20%, axis ticks 11px `muted-foreground`, no axis lines, no
tick lines, hover cursor at 40%. Tooltip: `rounded-md border border-border bg-popover px-2.5 py-1.5
text-[11px] shadow-md`, label muted, value `font-mono font-medium`. Series colors are fixed hex
chosen to read on both themes; chrome follows the tokens. Charts are 140–190px tall.

### AnimatedNumber ✓ `animated-number.tsx`

Counts from its last value to its new one on `duration-slow` with `Intl.NumberFormat` options, so
a polled figure settles instead of jumping.

## Inputs and overlays

### Input ✓ `input.tsx`, Textarea ✓ `textarea.tsx`, Label ✓ `label.tsx`

`h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs
transition-all placeholder:text-muted-foreground hover:border-foreground/20 hover:bg-accent/40
focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring/50
focus-visible:border-ring/50`. Textarea is the same with `min-h-24 py-2`. Errors:
`border-destructive/50 focus-visible:ring-destructive/30` and `aria-invalid`.

### Form field (recipe)

`space-y-1.5`: `Label` (`text-sm font-medium`, a red `*` when required, "— optional" in
`font-normal text-muted-foreground/70` when optional), the input, then one line under it — the
error `text-xs text-destructive`, else a hint `text-xs leading-relaxed text-muted-foreground`.
A form-wide error: `rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm
text-destructive`, `role="alert"`. In settings panels the label is uppercase instead:
`text-[11px] font-medium uppercase tracking-[0.06em] text-muted-foreground`.

### Select (recipe)

Trigger is the input recipe with a `ChevronDown size-4 opacity-50` that rotates open. List:
`max-h-72 rounded-lg border border-border bg-popover p-1 shadow-md animate-anchored`. Item:
`flex items-center rounded-md py-1.5 pl-2 pr-8 text-sm hover:bg-sidebar-accent
hover:text-sidebar-accent-foreground`, a `Check size-3.5 text-brand-500` at the right when chosen.
A picker of records is **one line per item**: a 16px mark (the kind's glyph or a brand icon), the
name, and a muted fact on the right (`ml-auto max-w-[50%] truncate text-xs text-muted-foreground`).
Groups get a label `px-2 py-1.5 text-xs font-medium text-muted-foreground`. A second description
line only for choices that need explaining.

### DropdownMenu ✓ `dropdown-menu.tsx`

Content `min-w-56 rounded-lg border border-border bg-popover p-1 shadow-md animate-anchored`. Item
`flex items-center gap-2 rounded-md px-2 py-1.5 text-sm focus:bg-sidebar-accent
focus:text-sidebar-accent-foreground`, glyphs `size-3.5 text-muted-foreground`; `variant=
"destructive"` turns it red with a `bg-destructive/10` focus. Separator `-mx-1 my-1 h-px
bg-border`. Order: everyday actions, separator, the destructive one last. An action that is not
allowed stays in the menu, disabled, with a tooltip saying why.

### Tooltip ✓ `tooltip.tsx`

A quiet elevated surface, never an inverted slab, no arrow: `max-w-[280px] rounded-md border
border-border bg-popover px-2.5 py-1 text-[11px] font-medium leading-relaxed text-balance
shadow-md`, 6px offset, 300ms first-open delay, instant between siblings, never hoverable. Native
`title=` is banned. A truncated path reveals in mono: `className="font-mono" side="bottom"
align="start"`.

### Modal ✓ `modal.tsx`, ConfirmProvider ✓ `confirm-dialog.tsx`, SidePanel (recipe)

See `references/layout.md`, "Overlays". The modal header leads with a small icon chip (`size-7
rounded-md` in the kind's tint). Footers end with a ghost "Cancel" and the primary action. A
confirm is opened from a hook (`await useConfirm()({ title, description, confirmLabel,
destructive })`) so no page carries its own dialog state; `ConfirmProvider` mounts the one dialog.

### Toasts (recipe)

Sonner, bottom-right, themed from the tokens. `toast.success("Project duplicated")` after a
mutation lands; `toast.error(result.error)` when it fails. Never a toast for something the page
already shows.

## States and loading

### EmptyState ✓ `empty-state.tsx`

Centred: an icon tile `size-14 rounded-lg bg-muted` with a `size-7 text-muted-foreground` glyph
(`size-10` / `size-5` when `compact`), title `mt-4 text-[15px] font-medium`, description `mt-1
max-w-md text-[13px] text-muted-foreground`, then the action `mt-6`. `py-16` (`py-8` compact).

### Skeleton ✓ `skeleton.tsx`

`animate-pulse rounded-md bg-accent`, sized like what it stands for. Rare: pages render with their
data; skeletons are for a panel that loads on open.

### Loader (recipe)

For a screen or panel waiting on something of its own: the product mark animating in the centre of
the column, appearing only after 200ms (`animate-fade-in-delayed`), so a short wait never flashes
it. Never a route's `loading.tsx`: a navigation keeps the page up and crossfades.

### PageTransition ✓ `page-transition.tsx`

Wraps the shell's region (the main column, or chat and the page together). `pageKey` names the page
on screen, the pathname; when a navigation changes it the region crossfades to the new page, and
any other render leaves it still.

### Reveal ✓ `reveal.tsx`

How a block comes and goes. See `references/motion.md`.

## Chat

Built for `references/chat.md`; each is a thin, styled frame the app fills.

| Component | What it is |
|---|---|
| `ChatHeader` ✓ | the `h-12` bar: title menu trigger, markers, panel buttons on the right |
| `ChatThread` ✓ | the bottom-anchored scroll region and its `max-w-3xl gap-7` column |
| `UserMessage` ✓ | the right-aligned bubble and its hover actions |
| `AssistantTurn` ✓ | a reply's steps, then its receipt row fading in |
| `ReasoningBlock` ✓ | the quiet "Thinking" / "Reasoning" disclosure |
| `ToolStepRow` ✓ | one tool call: status glyph, name as called, chips, duration, detail well, the ask it waits on, what it made |
| `ToolRunRow` ✓ | consecutive calls folded into one row with a count and the tools named |
| `ApprovalCard` ✓ | the warning-tinted card a call holds while it waits for the person |
| `ReplyReceipt` ✓ | copy, Trace, and the reply's figures |
| `ThinkingDots` ✓, `StreamingCaret` ✓ | waiting between steps; the caret after streaming text |
| `Prose` ✓ | reply text: styles a markdown renderer's plain elements |
| `Composer` ✓, `COMPOSER_CONTROL` | the field, the control row with pill pickers and round send/stop, the optional footer strip |
| `ChatListItem` ✓ | a chat's sidebar row with its status mark and hover menu |

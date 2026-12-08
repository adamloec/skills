# Layout

The frame every page sits in, and how a page opens.

## The frame

```
┌──────────┬─────────────────────────────────────────────┐
│ sidebar  │  main column (the one scroll region)        │
│ 264px    │   ┌─────────── max-w-5xl ───────────┐       │
│          │   │ page header / condensed bar     │       │
│ brand    │   │ pinned controls                 │       │
│ nav rows │   │ body…                           │       │
│ lists    │   │                                 │       │
│          │   │ footer (sticky to the bottom)   │       │
│ account  │   └─────────────────────────────────┘       │
└──────────┴─────────────────────────────────────────────┘
```

- `flex h-screen overflow-hidden`: the sidebar, then the main column. **There is no top bar.**
  Identity, search and settings live in the sidebar; the page owns everything to its right.
- The main column is the only thing that scrolls. It shows no scrollbar.
- A navigation keeps the page on screen until the next one is ready, then the main column
  crossfades to it: the shell wraps it in `ui/components/page-transition.tsx` with
  `pageKey={pathname}`. Only a change of the key moves, so a refresh or a filter in the query holds
  still. A shell that holds chat beside the page wraps both in one, and counts chat as one page.
  There is no route `loading.tsx`: it would put a loader up the moment a link is clicked.

## The sidebar

`ui/components/sidebar.tsx`. `bg-sidebar`, full height, `border-r border-sidebar-border`.

| Part | Recipe |
|---|---|
| width | 264px by default; resizable 220–420px with a 1px handle that tints `bg-primary/30` on hover; collapses to a 56px icon rail whose labels fade while the icons stay put |
| brand row | `h-12 px-2.5`: the mark `size-[22px]` + product name `text-[15px] font-semibold tracking-tight`; the collapse button `size-8 rounded-lg text-muted-foreground hover:bg-sidebar-accent` |
| nav | `space-y-0.5 px-2 pb-2` |
| nav row | `flex h-8 w-full items-center gap-2.5 rounded-lg px-3 text-[13px] font-medium` + `size-4` icon |
| idle row | `text-foreground/80 hover:bg-sidebar-accent hover:text-foreground` |
| active row | `bg-primary/10 text-primary` |
| overflow | secondary pages go in a "More" row that opens a dropdown (`text-[13px]` items with `size-3.5` icons) |
| a list | heading `h-9 px-4.5 text-[12px] font-medium text-muted-foreground`; day headings `px-2.5 pt-3 pb-1 text-[11.5px] text-muted-foreground`; rows `h-8 rounded-lg px-2.5 text-[13px]`, truncating; the list scrolls on its own with no scrollbar |
| account | pinned at the foot: `border-t border-sidebar-border p-2`, an avatar + name row opening the account menu (settings, theme, organization switch, sign out) |

Pinned primary pages sit in the nav; the rest go under More. A row that is a list item (a recent
chat, a pinned document) ends in a status mark: a spinner while working, a warning dot while
waiting on the person, a red or brand dot for unread outcomes.

## The page column

`ui/components/shell-main.tsx`:

```tsx
<main className="@container/page scrollbar-none relative min-w-0 flex-1 overflow-y-auto px-6">
  <div data-slot="page-content" className="mx-auto flex min-h-full max-w-5xl flex-col pt-6">
    {page}
    <ShellFooter />
  </div>
</main>
```

- `max-w-5xl` (1024px) reading column, centred, 24px gutters.
- After the page: `mt-auto h-12` of room, then the footer, which sticks to the bottom of the window
  and has a 24px fade above it so content dissolves as it passes under.
- The footer itself: `border-t border-border/40 pb-6 pt-3.5 font-mono text-[11.5px] tabular-nums
  text-muted-foreground/60`, reading "Product 1.4.2" — the product and the release it runs.

## The page root

Every page renders one root: `<div className="flex flex-col gap-5">`. The header, its pinned
controls, alerts and body blocks are all direct children. This is load-bearing: a sticky element
sticks only within its parent, and the fades under pinned chrome are sized to the 20px gap.

## How an index page opens — `PageHeader`

```
Projects  (24)                                         [ + New project ]
Everything your team is building, and where each one stands.
───────────────────────────────────────────────────────────────────────
⌕ Search projects                         All 24  Live 9  Paused 3  Draft 12   ← pinned
```

| Slot | Recipe |
|---|---|
| title | `text-[22px] leading-tight font-semibold tracking-[-0.02em]` |
| count | pill beside it: `mt-0.5 rounded-full border border-border/60 bg-muted/40 px-2 py-0.5 font-mono text-[11px] tabular-nums text-muted-foreground/70`; omit while there is nothing |
| description | one sentence: `mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-muted-foreground/80` |
| action | the page's one primary action (`PageAction`), right-aligned, `gap-2` with an owner/scope filter beside it if the page has one |
| controls | search, filter chips, tabs — pinned while the page scrolls |
| condensed | figures worth keeping in view, shown on the right of the condensed bar |

**Condensing.** As the page scrolls, the opening crossfades into a slim pinned bar (`h-10`: the
title at 15px, the count pill, and `condensed` on the right with `gap-5`) while the title moves and
scales from one place to the other. It tracks the scroll position; it never plays on its own. The
header's box keeps its full height, so nothing under it jumps. A page too short to scroll the whole
way never condenses and never gains scroll to make room. `CondenseHeader` does this; never build a
header from your own scroll listener.

## How a detail page opens — `DetailHeader`

```
‹ All runs
┌──────────────────────────────────────────────────────────────────────┐
│ [▶]  Nightly import   ( ● Running )                      [Cancel]    │
│      Pulls yesterday's orders and reconciles them.                   │
│      Data team · v14 · 1,204 rows · started 2 min ago               │
└──────────────────────────────────────────────────────────────────────┘
 Overview   Steps 12   Logs   Settings                                   ← pinned
 ‾‾‾‾‾‾‾‾
```

| Slot | Recipe |
|---|---|
| back | `flex w-fit items-center gap-1.5 text-[12.5px] text-muted-foreground hover:text-foreground/80` with `ChevronLeft size-3.5`; names the list: "All runs" |
| aside | right of the back link: a filter that scopes the whole page (a date range) |
| card | `rounded-xl border border-border/60 bg-card`, body `flex items-start gap-3 px-5 py-4` |
| tile | `DetailTile`: `size-9 rounded-[10px] border border-brand-500/20 bg-brand-500/10`, glyph `size-[18px] text-brand-soft-foreground strokeWidth 1.75` |
| title | `text-[19px] font-semibold tracking-tight`, truncating; status pill beside it with `gap-2.5` |
| description | `mt-1.5 max-w-2xl text-[13px] text-muted-foreground` |
| meta | facts as one line: `mt-1.5 text-[12px] text-muted-foreground`, items separated by a `·` in `text-muted-foreground/40`; figures inside it mono |
| actions | right side of the card: outline or tinted buttons, `gap-2` |
| children | under the facts: a row of `StatItem`s, a meter |
| controls | the tab bar, pinned |
| condensed | given, the card condenses to an `h-12` bar (title 15px, status, figures on the right) |

## Pinned controls — `PageControls`

`sticky top-[var(--pin-top,0px)] z-20 -mx-6 -mt-3 flex flex-col gap-3 bg-background px-6 pt-3`,
with a `h-5` gradient from `background` to transparent hanging below it.

- It pins under the condensed bar (`--pin-top`), only as wide as the column.
- Its fill runs 24px past the column on both sides (`-mx-6 px-6`), so no card edge shares its edge —
  a shared half-pixel edge lets a card's border bleed through.
- Its bottom becomes `--pin-under`, where a `DataTableHeader pinned` sticks. While the table header
  is stuck there, the fade steps aside so the column labels stay crisp.
- An action that must stay reachable while scrolling goes in the controls (the tab bar's `right`
  slot), not in the header's `action`.

## Fill pages

A page that runs its own scroll regions — a canvas, a builder, a split editor, settings — marks its
root `data-fill`. It gets the column's full height, the shell's room and footer step aside, and the
page renders `<ShellFooter />` at the end of its own scrolling region, which keeps 24px of side
padding (`-mx-6 px-6`).

## Container queries

The page column is `@container/page`. A page beside another panel is about half a window wide, so
pages adapt to their column, never the window: `@lg/page:`, `@2xl/page:`, `@4xl/page:`,
`@6xl/page:`. Typical uses:

- table columns appear at `@2xl/page:` (a time column) and `@4xl/page:` (a descriptive column);
- stat rows go `grid-cols-2 @4xl/page:grid-cols-5`;
- chart rows go one column, then `@4xl/page:grid-cols-3`;
- card grids go `grid-cols-1 @2xl/page:grid-cols-2 @4xl/page:grid-cols-3`;
- a side rail moves beside its content at `@4xl/page:` and stacks below it before that.

## Overlays

| Surface | Recipe |
|---|---|
| scrim | `fixed inset-0 z-50 bg-black/70 backdrop-blur-[6px]`, fades in on base, out on fast |
| modal | centred, `rounded-xl border border-border bg-sidebar shadow-lg`, width `min(640px, 100vw - 48px)`, rises in with `animate-dialog-in` |
| modal header | `flex items-center justify-between border-b border-border px-5 py-3`: an icon chip + title (`text-[13px] font-semibold tracking-[-0.01em]`) + description (`mt-0.5 text-[11px] text-muted-foreground`), close `rounded-md p-1.5 text-muted-foreground/70 hover:bg-accent` |
| modal body | `min-h-0 flex-1 overflow-y-auto px-5 py-4` |
| modal footer | `flex items-center justify-end gap-2 border-t border-border px-5 py-3`, pinned |
| side panel | slides in from the right over a `bg-black/30` scrim; `border-l border-border bg-sidebar shadow-lg`; resizable by a 1px left handle; same header/body/footer as a modal, so a panel body ports between the two |
| confirm | `max-w-md` dialog: `size-8 rounded-full bg-destructive/10` warning glyph, 14px title, 12px description, footer with a quiet Cancel and the action |
| settings | a dialog over the page, opened from the account menu and addressed by a query parameter, not a route |
| menus, selects, popovers, tooltips | `rounded-lg border border-border bg-popover shadow-md`, rising 4px from the side they open on (`animate-anchored`) |

## Chat

A chat is the frame's other occupant, not a page: the sidebar, then either the chat or a page,
never both. See `references/chat.md`.

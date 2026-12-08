---
name: design
description: House visual language for web app UI — a quiet, dense, dark-first product look built from stepped neutral surfaces, one brand hue, hairline borders, pixel-tuned small type, monospaced figures, dot-and-pill status, page headers that condense over pinned controls, card tables, and token-only motion. Use when designing, building, rebuilding or restyling any page, layout, list, table, detail view, dashboard, settings screen, form, dialog, panel, empty/loading/error state, chart or theme, so every surface looks, reads and moves like the house design system.
when_to_use: Build or redesign a page or screen, rebuild a page from a screenshot or a description, "make it look like our other apps", choose type sizes, spacing, colors, borders or radii, design a list, table, card grid, detail page, dashboard, settings, form, modal or side panel, status badges, empty states, motion, light/dark theming, or swap in a new brand color.
---

# Design house style

This is how every app I build looks and moves. Follow it exactly. The **frontend** skill decides
where code goes and how it is shaped; this skill decides what it looks like. When a repo already
deviates, match the repo in that file and follow this guide for anything new.

## The look in one breath

A calm, dense tool. Dark by default. Surfaces are a short ladder of near-identical greys, separated
by hairlines rather than boxes or shadows. One brand hue marks what is primary, active or live;
everything else is one ink at different opacities. Type is small and tuned to the half pixel.
Every figure — counts, ids, versions, durations, times — is monospaced. Status is a dot and a word.
Pages open with a title that condenses into a slim bar as you scroll, while their tabs, filters and
search stay pinned under it. Lists are card tables on one shared grid. Nothing pops: things fade,
grow, glide and settle on three durations.

## Colors are a slot

The structure of the palette is the house style; the hue is not. The templates ship a green brand
and hue-free dark greys. To rebrand, replace the `--brand-*` scale and the `primary`/`ring`/
`brand-soft*` roles in `templates/ui/styles/tokens.css`, then re-tint the light theme toward the new
hue (`references/foundations.md`, "Rebranding"). Keep every token **name**.

## Workflow

### A. New app

1. Copy `templates/ui/` into the app's design-system folder (`src/ui/` in a house-style app,
   replacing what is there; the components keep the starter's props). It needs Tailwind v4,
   `radix-ui`, `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`, `sonner` and
   `@formkit/auto-animate`.
2. Import `ui/styles/globals.css` once from the root layout. Load Geist and Geist Mono with
   `next/font` as `--font-sans` / `--font-mono` and put `font-sans antialiased` on `<body>`. Mount
   `TooltipProvider`, `ConfirmProvider` and sonner's `<Toaster position="bottom-right" />` once in
   the app's providers.
3. Set the brand (above). Stamp `.light` on `<html>` from a cookie for light mode; dark is `:root`.
4. Build the frame from `ui/components/sidebar.tsx` + `ui/components/shell-main.tsx`, the main
   column wrapped in `ui/components/page-transition.tsx` (`references/layout.md`).
5. Build each page from a pattern. `templates/examples/` holds finished pages written only
   against `templates/ui/` (imported as `@/ui/…`) and sample data: an index list
   (`projects-page.tsx`), a detail page (`project-detail.tsx`), a dashboard (`activity-page.tsx`),
   a chat (`chat-page.tsx`) and the sidebar's chat list (`chat-list.tsx`). Start from the closest.

### B. Building or rebuilding a page

1. Name the page type: **index list**, **catalog**, **detail**, **dashboard**, **settings**,
   **form** (modal or side panel), **chat**, or **notice**. Read its section in
   `references/patterns.md` (chat: `references/chat.md`).
2. Compose it from `templates/ui/components/`. Never hand-roll a page header, table, tab bar,
   status badge, empty state or danger zone.
3. Fill every state the page can be in (`references/patterns.md`, "States").
4. Word it by `references/voice.md`.
5. Run the checklist at the end of this file.

### C. Rebuilding from a screenshot

Read it in this order, and map each part to the pattern before writing any markup: the frame
(sidebar, column width) → the header kind and what sits in its action and controls → the body
container (card table, card grid, tab-body card, stat row) → the row anatomy (lead tile, two-line
name, status cell, mono figure cells, right-aligned time, hover actions) → states. Take sizes from
`references/foundations.md`, not from the pixels: a screenshot's 12.8px is the scale's 13px.

## References

| Need | Read |
|---|---|
| palette roles, both themes, opacity ladders, type scale, spacing, radius, elevation, icons, rebranding | `references/foundations.md` |
| the frame: sidebar, page column, headers and condensing, pinned controls, footer, fill pages, container queries, overlays | `references/layout.md` |
| every component: when to use it, its API, its exact classes | `references/components.md` |
| page anatomies (index, catalog, detail, dashboard, settings, forms, notice) and all states | `references/patterns.md` |
| the chat surface: header, thread, replies, tool calls, approvals, composer, new chat, chat list | `references/chat.md` |
| durations, curves, named animations, Reveal, list motion, pending timing | `references/motion.md` |
| what the UI says: titles, descriptions, empty and error copy, status words, numbers | `references/voice.md` |

## The non-negotiables

1. **Tokens only, dark first.** Surfaces climb one ladder: `background` < `muted` < `card` <
   `popover` < `accent`. No hex in a className, no `dark:`, no fixed neutrals (`bg-zinc-900`), no
   white-alpha overlays. `.light` re-points the same tokens.
2. **Hairlines, not boxes.** Cards and tables `border-border/60`, header dividers `/50`, row
   dividers `/40`. Floating surfaces (menus, dialogs, tooltips) take the full `border-border`.
   Shadows mark elevation, never structure.
3. **Small, exact type.** Arbitrary pixel sizes from the scale (`text-[13px]`, `text-[12.5px]`,
   `text-[11px]`), never `text-sm`/`text-xs` inside a page. Titles: 22px index, 19px detail, 15px
   condensed bar. Body 13px. Labels 10.5–11px uppercase.
4. **Figures are mono.** Every number, id, version, duration, cost, date and count is
   `font-mono tabular-nums`, and usually muted. This is the strongest signature of the look.
5. **One ink, many opacities.** Hierarchy comes from `text-foreground` → `/90` → `/80` →
   `text-muted-foreground` → `/70` … `/40`, never from extra colors (`references/foundations.md`).
6. **Status is a dot and a word.** In a row: `StatusBadge` (7px dot + 12.5px label). Alone in a
   header or row title: the pill (tinted border/fill + 6px dot). Each domain maps its statuses with
   one `Record<Status, StatusStyle>`. In-flight states spin or pulse. Brand = live or good, warning
   = waits on a person or paused, destructive = failed, info = work in flight, muted = inactive.
7. **Pages open with the library header.** `PageHeader` on an index page, `DetailHeader` on a
   detail page, placed directly in a `flex flex-col gap-5` page root. Their `controls` (tabs,
   filters, search) pin under the condensed bar.
8. **Lists are card tables.** `DataTable` with one grid template in a `COLS` constant; rows are
   links or buttons; never `<table>` for a list. Columns hide by container query.
9. **Size by the column, never the window.** The page column is the `page` container:
   `@lg/page:`, `@2xl/page:`, `@4xl/page:`, `@6xl/page:`. Window breakpoints only inside overlays.
10. **Hover is one quiet gesture.** Rows wash `hover:bg-foreground/[0.025]`; cards lift
    `hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md`; row and card actions reveal
    from `opacity-0 group-hover:opacity-100` (and stay visible while their menu is open).
11. **Motion from tokens only.** 150 / 250 / 500ms, `ease-out` in, `ease-in` out. Something that
    appears while watched grows in (`Reveal`); pending shows on the row or button that acted,
    delayed so it never flashes; nothing dims the page. A navigation keeps the page up until the
    next is ready, then crossfades to it; there is no route loader.
12. **Every state is designed.** First run (tile + one line + the action, inside the same card the
    rows will fill), no matches (`SearchX` + "Clear filters"), loading (a delayed loader in a panel), inline error
    (tinted alert), destructive (confirm dialog + danger zone).
13. **The page has no visible scrollbar,** content fades out under pinned chrome, and no card edge
    ever lines up with a pinned fill.
14. **Words are facts.** Sentence case, taken from the data, no characterization the system cannot
    know. `—` for an empty value.
15. **One component per job.** If a recipe is missing, add it to `ui` once and use it everywhere;
    never restyle a primitive in a feature.

## Page skeletons

Index page (full version: `templates/examples/projects-page.tsx`):

```tsx
<div className="flex flex-col gap-5">
  <PageHeader
    title="Projects"
    count={projects.length}
    description="Everything your team is building, and where each one stands."
    action={<PageAction icon={Plus} onClick={create}>New project</PageAction>}
    controls={
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
        <SearchField value={query} onChange={setQuery} placeholder="Search projects" />
        <div className="flex items-center gap-0.5">{/* FilterChip per status */}</div>
      </div>
    }
  />
  <DataTable cols={COLS} animate>
    <DataTableHeader pinned>{/* DataTableColumn per column */}</DataTableHeader>
    {/* DataTableRow per project, or DataTableEmpty */}
  </DataTable>
</div>
```

Detail page (full version: `templates/examples/project-detail.tsx`):

```tsx
<div className="flex flex-col gap-5">
  <DetailHeader
    back={{ href: "/projects", label: "All projects" }}
    tile={<DetailTile icon={FolderKanban} />}
    title={project.name}
    status={<StatusBadge status={PROJECT_STATUS[project.status]} pill />}
    meta={[project.team, <span key="v" className="font-mono">v{project.version}</span>, "last run 2m ago"]}
    controls={<UnderlineTabs tabs={tabs} active={tab} onChange={setTab} />}
  />
  <div className="overflow-hidden rounded-xl border border-border/60 bg-card">
    <div className="flex flex-col gap-7 p-5">{/* Eyebrow sections, Field grid */}</div>
  </div>
</div>
```

Chat (full version: `templates/examples/chat-page.tsx`):

```tsx
<section className="relative flex h-full min-w-0 flex-1 flex-col bg-sidebar">
  <ChatHeader title={titleMenu} actions={panelButtons} />
  <ChatThread>
    <UserMessage actions={copyEditRetry}>{question}</UserMessage>
    <AssistantTurn receipt={<ReplyReceipt onOpenTrace={openTrace} figures="18.2k tokens · $0.04" />}>
      <ReasoningBlock text={reasoning} />
      <ToolRunRow title="4 tool calls" summary="list runs, read trace, read file">{rows}</ToolRunRow>
      <Prose>{answer}</Prose>
    </AssistantTurn>
  </ChatThread>
  <div className="shrink-0 px-4 pt-2 pb-5">
    <div className="mx-auto w-full max-w-3xl"><Composer {...composer} /></div>
  </div>
</section>
```

## Before you finish

- [ ] The page root is `flex flex-col gap-5` and opens with `PageHeader` or `DetailHeader`.
- [ ] No hex, `dark:`, fixed neutral or white-alpha class; no `text-sm`/`text-xs` in page content.
- [ ] Every figure is `font-mono tabular-nums`; empty values read `—`.
- [ ] Borders use the hairline ladder; floating surfaces use full `border-border` + a shadow token.
- [ ] Layout changes use `@…/page:` container variants, not `sm:`/`md:`/`lg:`.
- [ ] Status renders through one `Record<Status, StatusStyle>` and `StatusBadge`.
- [ ] Lists are `DataTable` with a `COLS` constant; rows are links or buttons with hover wash.
- [ ] First run, no matches, loading, pending, error and destructive states all exist.
- [ ] No duration or easing literal, no `motion-reduce:`; things that appear use `Reveal`.
- [ ] Both themes checked: nothing white in light mode, nothing invisible in either.

# Foundations

The values every surface is built from. The source of truth is `templates/ui/styles/tokens.css`
and `globals.css`; this file explains them and says which one to reach for.

## Palette

### Surfaces: one ladder

Dark is the default and lives on `:root`. The dark neutrals are hue-free greys a few lightness
steps apart; depth comes from the step, not from shadow. A new surface goes between two existing
steps and is never darker than the page.

| Token | Dark | Light | What it is |
|---|---|---|---|
| `background` | `#161616` | `#D6DDD8` | the page, the sidebar, pinned fills, modal and panel bodies |
| `muted` | `#191919` | `#CCD4CE` | recessed wells: table section strips (`/30`), count pills (`/40`), empty-state icon tiles |
| `card` | `#1D1D1D` | `#E2E9E4` | cards, card tables, stat tiles, the detail header card, the composer |
| `popover` | `#232323` | `#E7EEE8` | menus, selects, tooltips, chart tooltips |
| `accent` | `#2C2C2C` | `#C3CCC5` | hover fills, the active filter chip, the selected segment, skeletons |
| `secondary` | `#303030` | `#C3CCC5` | the secondary button |
| `sidebar` | `#161616` | `#E2E9E4` | the sidebar and floating editors (modal, side panel) |
| `sidebar-accent` | `#183028` | `#CDE7D8` | a brand-tinted hover/focus fill for nav rows and menu items |

### Ink

| Token | Dark | Light | |
|---|---|---|---|
| `foreground` | `#EFEFEF` | `#171C19` | all text, at the opacities below |
| `muted-foreground` | `#989898` | `#4F5A53` | secondary text, icons, labels |
| `border` | `#2E2E2E` | `#B0BAB3` | every hairline, nearly always with an opacity |
| `input` | `#424242` | `#A4AFA8` | form-control borders only |

### Brand and meaning

| Token | Value | Use |
|---|---|---|
| `brand-50 … brand-950` | fixed scale, both themes | fills that carry the brand: live dots (`bg-brand-500`), the tab underline (`bg-brand-400`), meters (`bg-brand-500`), tinted tiles (`bg-brand-500/10 border-brand-500/20`) |
| `primary` | brand-500 dark / brand-600 light | the one primary action, active nav row (`bg-primary/10 text-primary`), links, focus |
| `primary-foreground` | white dark / off-white light | text on `bg-primary` |
| `ring` | brand-500 | focus rings (`ring-ring/50`) |
| `brand-soft` / `brand-soft-foreground` | brand tint + brand ink, per theme | brand-colored **text and glyphs**: icon in a brand tile, "running" figures, "Active" chips, in-text links. Never put fixed `text-brand-300` text on a light surface |
| `violet-soft` / `violet-soft-foreground` | a second identity hue | the second first-class object kind (see "Identity tiles") |
| `success` | brand-500 | positive deltas and outcomes |
| `warning` | amber | waiting on a person, paused, degraded figures (success rate under 90%) |
| `destructive` | red | failed, delete, errors |
| `info` | blue | work in flight that needs nobody, automation sources |

The rule for meaning: **brand = live or good, warning = needs a person or paused, destructive =
failed, info = in flight on its own, muted = inactive.** A status that needs none of those is muted.

Light mode is a material, not paper: every light neutral is tinted toward the brand hue, there is
no pure white anywhere (even `primary-foreground` is off-white), and shadows are a faint tint of the
brand's darkest shade instead of black.

### Opacity ladders

Hierarchy is one ink at different strengths. Pick by role, not by taste.

**Text**

| Class | Role |
|---|---|
| `text-foreground` | page and card titles, the active tab, focused values, a row name on hover |
| `text-foreground/90` | row names, field values, stat values |
| `text-foreground/80` | secondary values in cells (environment, owner), section-strip group names, first-run titles inside a table |
| `text-muted-foreground` | descriptions inside cards, meta lines, data cells, menu hints |
| `text-muted-foreground/80` | the page description under an index title |
| `text-muted-foreground/70` | quiet values, footnotes, a card's mono footer line |
| `text-muted-foreground/60` | row sub-lines, `Eyebrow` labels, column labels, the footer, first-run copy |
| `text-muted-foreground/55` | `Field` labels |
| `text-muted-foreground/50` | timestamps at a row's end, shelf counts |
| `text-muted-foreground/40` | placeholders, inactive chip counts, a kebab at rest, the search glyph at rest, `·` separators |
| `text-muted-foreground/30` | the decorative glyph of a no-matches state |

**Borders**

| Class | Role |
|---|---|
| `border-border/60` | cards, card tables, stat tiles, the detail header card, danger-zone rows, count pills |
| `border-border/50` | under a table's column labels, under a section head, sparkbar wells |
| `border-border/40` | between rows, above a card's footer line, above the page footer, above a save bar |
| `border-border` | floating surfaces (menus, dialogs, tooltips, popovers), the tab bar baseline, segmented controls, modal header/footer dividers |
| `border-input` | inputs, selects, textareas |
| `border-{status}/30` | status pills, tinted buttons, alert boxes |
| `border-dashed border-border/70` | a thing not yet set up (an unconnected catalog card, an empty well) |
| `hover:border-primary/35` | a card under the pointer |

**Fills**

| Class | Role |
|---|---|
| `bg-card` | cards and tables |
| `bg-card/40`, `/45` | quieter containers: chart cards, no-match boxes outside a table, unconfigured cards |
| `bg-background/40` | wells inside a card (sparkbars, a preview frame) |
| `bg-muted/30` | table section strips |
| `bg-muted/40` | count pills |
| `bg-accent` | active filter chip, selected segment, skeleton |
| `bg-accent/40`–`/50` | input hover, chip hover, a neutral inline note |
| `bg-foreground/[0.025]` | row hover |
| `bg-foreground/[0.04]` | the row whose detail is opening |
| `bg-{status}/10` | status pills and their deltas |
| `bg-{status}/[0.06]` | tinted buttons, inline alerts |
| `bg-{status}/15` | small source/kind chips (`rounded-md px-2 py-[3px] text-[11px]`) |
| `bg-black/70 backdrop-blur-[6px]` | the dialog scrim; `bg-black/30` behind a side panel |

## Type

Geist for text, Geist Mono for figures, loaded with `next/font` as `--font-sans` and
`--font-mono`, `font-synthesis: none`, `antialiased`. Sizes are pixel-exact arbitrary values.

| Size | Treatment | Used for |
|---|---|---|
| 22px | `font-semibold leading-tight tracking-[-0.02em]` | index page title, settings panel title; `font-medium tracking-tight` for a centred hero question |
| 19px | `font-semibold tracking-tight` | detail page title |
| 15px | `font-semibold tracking-[-0.02em]` | the condensed bar title; notice titles (`tracking-[-0.01em]`); the product name in the sidebar; first-run titles (`font-medium`) |
| 14px | `leading-relaxed` | conversation text and the composer; first-run titles inside a table (`font-medium text-foreground/80`); confirm-dialog title (`font-semibold`) |
| 13.5px | `leading-relaxed` | the page description; catalog card names (`font-semibold`) |
| 13px | `font-medium` | row names, tab labels, sidebar rows, field values, page action (`font-semibold`), modal title (`font-semibold tracking-[-0.01em]`), body copy |
| 12.5px | | data cells, card descriptions, `StatTile` label (`font-medium`), row status label (`font-medium`), back link, alert text, secondary buttons |
| 12px | | row sub-line, meta line, filter chips (`font-medium`), segmented options, section-head descriptions, "Clear filters" |
| 11.5px | | mono timestamps at a row's end, settings-row hints, the footer (mono), a card's mono footer line |
| 11px | | count pills, `Eyebrow` and `Field` labels (uppercase), tooltips (`font-medium`), chart axes, modal descriptions, stat sub-lines |
| 10.5px | | column labels (`font-semibold uppercase tracking-wide`), status pill labels (`font-medium tracking-wide`), mini chips, shelf counts |
| 10px | | filter-chip counts (mono), the sub-status line under a status, settings-nav group labels (`uppercase tracking-[0.1em]`), notice eyebrows |

Figures: `StatTile` values `font-mono text-2xl font-semibold tracking-tight`; `StatItem` values
`font-mono text-[15px] font-semibold tracking-tight`. Labels in uppercase always carry tracking
(`tracking-wide` at 10.5px, `tracking-wider` at 11px). Headings get negative tracking; body never
does.

## Spacing

| Where | Value |
|---|---|
| page column | `px-6`, `max-w-5xl` centred, `pt-6`; 48px of room before the footer |
| page root | `flex flex-col gap-5` — every header, control bar and body block is a sibling |
| detail header card | `px-5 py-4`, tile-to-text `gap-3` |
| tab body card | `p-5`, sections `gap-7`, `Eyebrow` `mb-2.5` above its block |
| card table | header `px-4 py-2.5`, rows `px-4 py-3`, columns `gap-3` |
| section head inside a card | `px-5 py-3.5` with `border-b border-border/50` |
| catalog card | `px-4 py-3.5`, internal `gap-2.5`; grid `gap-2` |
| stat tiles | `p-4`; row `gap-3.5` |
| chart cards | `p-4`; row `gap-4` |
| field grid | `gap-x-8 gap-y-5` |
| control bar | `flex flex-wrap items-center justify-between gap-x-5 gap-y-2`; chip groups `gap-0.5` |
| inline | glyph + text `gap-1.5`; title + pill `gap-2.5`; tile + text `gap-3` |
| modal / side panel | header `px-5 py-3`, body `px-5 py-4`, footer `px-5 py-3` |

## Radius

| Radius | Used on |
|---|---|
| `rounded-full` | pills, dots, avatars, the send button |
| `rounded-md` | buttons, inputs, filter chips, menu items, tooltips, icon buttons, kebabs |
| `rounded-lg` | the page action, row tiles (`size-9`), menus, popovers, select lists, danger-zone rows, alerts, sidebar rows, sparkbar wells |
| `rounded-[10px]` | the detail tile (`size-9`) |
| `rounded-xl` | cards, card tables, stat tiles, the detail header card, dialogs, modals, chart cards, the composer, large tiles (`size-12`) |
| `rounded-2xl` | containers that stand in for a whole list (no-match box outside a table), conversation bubbles |
| `rounded-[7px]` / `rounded-[5px]` | segmented control track / option |

The base `--radius` is `0.5rem`; `rounded-sm/md/lg/xl` are derived from it.

## Elevation

Four shadow tokens, each defined per theme (deep in dark, soft and brand-tinted in light). Use the
utility, never a `shadow-[…]` literal, and in inline styles read `var(--elevation-*)`.

| Utility | Used on |
|---|---|
| `shadow-xs` | inputs, outline buttons, the composer |
| `shadow-sm` | cards, the page action, the selected segment |
| `shadow-md` | menus, popovers, tooltips, a card under the pointer |
| `shadow-lg` | dialogs, modals, side panels |

## Icons

`lucide-react`, always.

| Size | Used for |
|---|---|
| `size-3` | inside mini chips, chevrons in small controls |
| `size-3.5` | menu items, page action, back-link chevron, section-strip icons, buttons in cards |
| `size-4` | a row's leading glyph, toolbar and kebab buttons, sidebar rows, search |
| `size-[18px]` | the detail tile glyph |
| `size-5` | large tiles, the no-matches glyph |
| `size-7` | the empty-state tile glyph |

Glyphs inside tiles and rows use `strokeWidth={1.75}`; large decorative glyphs `1.5`; controls keep
the default. Icon color is `text-muted-foreground` at `/70`, `/60` or `/45`, or the tile's tint.

### Identity tiles

Each first-class kind of object has one identity: a glyph in a tinted square, the same everywhere
the object appears (its list row, its detail header, a picker, an empty state).

```tsx
<span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-brand-soft-foreground/25 bg-brand-soft">
  <FolderKanban className="size-4 text-brand-soft-foreground" strokeWidth={1.75} />
</span>
```

The primary kind uses `brand-soft`, the second `violet-soft`; a large version is `size-12
rounded-xl` with a `size-5` glyph at `strokeWidth={1.5}`. Third-party brands (an integration's own
color) tint the same shape inline: background `color-mix(in srgb, <color> 13%, transparent)`,
border `0.5px solid color-mix(in srgb, <color> 27%, transparent)`, glyph in `<color>`. The detail
page's tile is the brand version: `size-9 rounded-[10px] border border-brand-500/20 bg-brand-500/10`
with a `size-[18px]` glyph in `text-brand-soft-foreground`.

## Container breakpoints

The page column is a container named `page`. Inside a page:

| Instead of | Use |
|---|---|
| `sm:` | `@lg/page:` |
| `md:` | `@2xl/page:` |
| `lg:` | `@4xl/page:` |
| `xl:` | `@6xl/page:` |

Modals, side panels and dialogs are portalled to the window, so their contents keep window
breakpoints.

## Rebranding

1. Pick the brand's 500 (the primary in dark). Build the scale around it: 950/900 near-black of the
   hue, 700/600 darker, 400/300 lighter, 50 a pale wash. Put it in the `--brand-*` block.
2. Dark: `primary` and `ring` = brand-500, `sidebar-accent` = the hue at very low lightness
   (about 15% L, low chroma), `sidebar-accent-foreground` = brand-300, `brand-soft` = brand-500 at
   18% alpha, `brand-soft-foreground` = brand-300.
3. Light: `primary` = brand-600, `primary-foreground` = an off-white with a breath of the hue,
   `brand-soft` = a pale opaque tint, `brand-soft-foreground` = a deep shade (about brand-700).
4. Re-tint the light neutrals: keep each step's lightness from the table above and move its hue to
   the brand's at low chroma (OKLCH chroma about 0.01–0.02). Re-tint the light shadows the same way.
5. Leave the dark neutrals hue-free, and leave `warning`, `destructive` and `info` alone unless the
   new brand collides with one of them.
6. Check both themes: every tinted text still reads, nothing is pure white in light mode.

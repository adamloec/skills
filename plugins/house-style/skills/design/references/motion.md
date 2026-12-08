# Motion

Motion is decided once, in the Motion block of `templates/ui/styles/globals.css`, and every surface
takes it from there. A thing that appears, leaves, or changes value while someone is looking at it
moves; it never cuts. Nothing moves for decoration.

## Tokens

| Token | Value | For |
|---|---|---|
| `duration-fast` | 150ms | hover, press, exits, anything anchored to the pointer. A bare `transition-*` already resolves to this |
| `duration-base` | 250ms | enters, reveals, a surface opening, a layout moving, the tab underline |
| `duration-slow` | 500ms | progress and values settling: meters, counted numbers, fading a backdrop away |
| `ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | enters and moves, and every transition's default |
| `ease-in` | `cubic-bezier(0.5, 0, 0.75, 0)` | exits — leaves without lingering |
| `ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | a thing moving between two resting places: a docked panel's width |

The tokens are emitted as runtime custom properties (`@theme static`), so inline styles and
JS-driven motion read the same values (`var(--transition-duration-base)`, `var(--ease-out)`).
Production CSS may minify `250ms` to `.25s`; parse units when reading them in JS.

## Named animations

| Utility | What it does | Used by |
|---|---|---|
| `animate-fade-in` / `animate-fade-out` | opacity, base in / fast out | scrims, a status change |
| `animate-fade-in-delayed` | hidden for 200ms, then fades in | loaders — a fast wait never flashes one |
| `animate-dialog-in` / `animate-dialog-out` | opacity + scale from 0.97 | dialogs and modals |
| `animate-anchored` | opacity + scale 0.97 + 4px rise from the side it opens on, reversing on close | every menu, select, popover, combobox and tooltip (reads Radix `data-side` / `data-state`) |
| `animate-slide-in-right` / `-out-right` | translate from the right edge | side panels |
| `animate-thinking` | three children pulsing in turn | the dots while an assistant works on its next step |
| `animate-pulse` | Tailwind's pulse | live dots, in-flight sparkbars, a running tool's name, skeletons |
| `animate-spin` | Tailwind's spin | `Loader2` for in-flight states |

A new kind of motion is a new token or named animation in `globals.css`, beside these. Never a
literal in a component.

## What to reach for

- **Pages crossfade.** A navigation keeps the page on screen until the next one is ready, then the
  shell's region crossfades to it (`PageTransition`: React's `ViewTransition` over the browser's
  View Transitions API, the `page` class in `globals.css`, `duration-base` + `ease-out`). It runs
  only when the shell's `pageKey` changes, never on a refresh. No route loader, no fade-in on
  arrival; a browser without view transitions swaps in one cut, still never through a blank.
- **A block that comes and goes** — a banner, a progress card, a disclosure's body, an inline
  error — is a `Reveal`. It grows to its height and fades, keeps showing its last content while it
  collapses, and is inert when closed. Put its spacing on `className` (`pt-3`), not on a parent's
  `gap`: a closed `Reveal` still occupies a gap slot. Never `{open && <Block />}` for something that
  appears while the viewer watches.
- **A list that changes under the viewer** (live rows arriving, leaving, reordering) is
  `DataTable animate`: rows ease in, out and into new places. Leave it off where rows change only
  by navigation or paging.
- **A state with timing** goes through `useLinger(active, { delay, hold })`. `delay` (150ms) keeps
  a quick action from flashing a pending state; `hold` (400ms) keeps a finished state ("Saved",
  "Done") on screen long enough to read.
- **Values settle.** `MeterBar` grows from empty and glides between readings; numbers count to
  their new value; `StatusBadge` crossfades when the status changes; the tab underline slides.
- **A panel docked to an edge** (sidebar, a right-hand panel beside the page) animates its width
  alone on `duration-base` + `ease-in-out`, pushing the page rather than covering it. What it holds
  fades with it and is never unmounted on close.
- **An element that changes places** glides there (FLIP): measure it before the change, then
  animate from the old rect to the new one in a layout effect. It must be the same element before
  and after.
- **Scroll-linked motion** (the condensing header) tracks the scroll position frame by frame and
  never plays on its own. It writes styles directly, so scrolling never re-renders React.
- **Hover** is the fast token: color and opacity changes, a card's 2px lift, a `Plus` turning 90°,
  a search field widening from 192px to 240px on focus.

## Rules

- No duration or curve literals: no `duration-200`, `ease-[cubic-bezier(…)]`,
  `animate-[fade-in_180ms_…]`. Use the tokens.
- No `motion-reduce:` classes. `globals.css` honours reduced motion once, for everything, by
  completing motion instantly rather than switching it off, so whatever an animation reveals still
  ends up revealed.
- Pending shows where the action happened — the row, the button — never by dimming a whole page.
  The one exception is switching the whole workspace's scope, which may cover the page.
- A live list doesn't re-sort under the cursor. Order changes when the viewer acts (a filter, a
  visit), not when a status changes.
- A value produced after the first paint (a title a model writes, a figure that loads) streams or
  fades into an empty place. Never show a placeholder that is then swapped for the real thing.
- First paint is final: what the server rendered is what the browser shows. No flash of a default
  theme, an empty store or the server's time zone before the real one arrives.

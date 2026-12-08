# Chat

The conversation surface: a thread of turns with an assistant that thinks, calls tools, asks for
approval and answers, and the composer under it. Example: `templates/examples/chat-page.tsx`;
pieces: `templates/ui/components/chat/`.

## Where it sits

Chat is not a page in the page column. It is the frame's other occupant: the sidebar, then either
the chat or a page. The chat section is `relative flex min-w-0 flex-1 flex-col bg-sidebar` and owns
its own scrolling; it never sits beside a page, and moving to a page and back never restarts a
running turn (keep it mounted and hide it).

```
┌──────────┬───────────────────────────────────────────────────────────┐
│ sidebar  │ Nightly import fix ▾                          [≡] [▣]    │ ← header h-12
│          ├───────────────────────────────────────────────────────────┤
│ + New    │            ┌──────────── max-w-3xl ────────────┐          │
│ ⌕ Search │            │                 ┌───────────────┐ │          │
│ pages…   │            │                 │ user message  │ │          │
│          │            │                 └───────────────┘ │          │
│ Pinned   │            │ › Reasoning                        │          │
│  chat  ● │            │ ✓ Read 3 files            ›        │          │
│ Today    │            │   read file, list dir              │          │
│  chat  ◌ │            │ reply text…                        │          │
│  chat    │            │ ⧉ ⌥ Trace              12.4k · $0.03│          │
│          │            ├────────────────────────────────────┤          │
│ account  │            │ composer                           │          │
└──────────┴────────────┴────────────────────────────────────┴──────────┘
```

## The header

`flex h-12 shrink-0 items-center gap-1 px-2.5`, with `border-b border-sidebar-border` once there is
a chat (a new chat has none).

- **Title**: a button that opens the chat's menu (Pin/Unpin, Rename, Share, separator, Delete):
  `flex h-8 min-w-0 items-center gap-1.5 rounded-lg px-2 text-[13px] font-medium hover:bg-accent
  data-[state=open]:bg-accent`, the title truncating, then `ChevronDown size-3.5
  text-muted-foreground`. Rename swaps it for an input of the same size in place.
- **Markers** after the title: a tiny uppercase chip for a fork or a shared chat (`rounded-full
  bg-accent px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.05em] text-muted-foreground`).
- **Right**: `ml-auto flex items-center gap-0.5` of ghost `icon-sm` buttons with tooltips — one opens
  what the chat knows (its context) as a popover, one opens what the chat made (its work) as a panel
  beside the thread. Pressed state `bg-accent text-foreground`.
- A side panel opened from here is a docked `ShellPanel`-style column on the right, resizable,
  pushing the thread rather than covering it.

## The thread

A bottom-anchored scroll region: `flex flex-1 flex-col-reverse overflow-y-auto
[overflow-anchor:none]` with no scrollbar, holding one column
`mx-auto mb-auto flex w-full max-w-3xl flex-col gap-7 px-6 py-6`.

- It stays pinned to the newest line while a reply streams, unless the reader scrolled up — then it
  holds their place exactly as content grows below, and re-pins when they scroll back down.
- Sending a message pins it to the bottom again.

### A question

Right-aligned bubble: `max-w-[85%] rounded-2xl bg-accent/70 px-4 py-2.5 text-[14px]
leading-relaxed whitespace-pre-wrap`. Attachments are chips above the text inside the bubble
(`size-7 rounded bg-accent` file glyph + name `max-w-[120px] truncate`).

Under it, right-aligned and shown only on hover (always on touch): copy, edit, retry as `size-7
rounded-md` ghost icon buttons with `size-3.5` glyphs, each named by a tooltip. Edit swaps the
bubble for an inline editor with Cancel / Send.

### A reply

A turn is `flex flex-col gap-2.5`, its body `flex flex-col gap-3`, all at `text-[14px]
leading-relaxed text-foreground`. **No bubble, no avatar, no name.** In order:

1. **Reasoning** — a quiet disclosure, never a titled box: `flex items-center gap-1 text-[12.5px]
   text-muted-foreground hover:text-foreground`, a `ChevronRight size-3` that turns 90° when open,
   the word "Thinking" (with a `size-1 animate-pulse` dot) while live, "Reasoning" after. It is
   open while the model thinks and folds shut the moment the answer starts; the text sits in a
   `Reveal`: `mt-1.5 border-l-2 border-border/50 pl-3 text-[12.5px] leading-relaxed
   text-muted-foreground whitespace-pre-wrap`.
2. **Steps**, in the order they happened: text, tool calls, a message the person steered into the
   running turn (right-aligned `rounded-2xl bg-muted px-3 py-1.5 text-[13px] text-foreground/85`
   with a `CornerDownRight` glyph).
3. **Waiting** — between steps, three dots (`size-1.5 rounded-full bg-primary/40`, staggered pulse:
   `animate-thinking`). While text streams, a `size-1.5 animate-pulse rounded-full bg-primary/60`
   caret after the last word.
4. **The receipt row** under a finished reply, fading in: `-ml-1.5 flex items-center gap-0.5` —
   copy, a "Trace" text button (`h-7 rounded-md px-2 text-[12px] text-muted-foreground
   hover:bg-accent` with `ListTree size-3.5`), and on the right `ml-auto text-[11.5px] tabular-nums
   text-muted-foreground` figures: "12.4k tokens · $0.03", broken down on hover.

Live and settled turns draw identically, so nothing moves when the stream finalizes.

### Tool calls

Each call is one compact row the full width of the turn (`-mx-2 w-[calc(100%+1rem)]`):

```
✓ read file  v3  1.2s ›
◌ search docs…
  ↳ fetching page 2
✕ write file  340ms ›
  Permission denied: /etc/hosts
```

- Button: `flex w-fit max-w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[13px]
  hover:bg-accent/60`.
- Lead glyph, `size-3.5`: `Check text-primary` done, `Loader2 animate-spin text-primary` running,
  `X text-destructive` failed, `ShieldCheck text-warning` waiting for approval, `ShieldX
  text-muted-foreground` refused, a filled `Square size-3` stopped.
- Name: the tool's name **as called**, `font-medium truncate`, `text-foreground/85` done,
  `text-muted-foreground animate-pulse` + "…" running, `text-destructive/90` failed.
- Then optional chips (a version), a mono duration `text-[11px] tabular-nums
  text-muted-foreground`, and a `ChevronRight size-3.5` that turns when open.
- Under the row, indented to the name (`pl-[30px] text-[12px]`): the sub-step a running call is on
  (`CornerDownRight size-3`), or a failed call's error (`line-clamp-2 text-destructive/80`).
- Open: a `Reveal` holding a well `rounded-lg border border-border/60 bg-card/40 p-3` with a readable
  view of the result first (rows, a trace), and "Show the raw call" (`text-[12px]
  text-muted-foreground`) for the input/output JSON (`font-mono text-[11px]`).

**Runs fold.** Consecutive successful calls become one row: done, "12 tool calls" with the tools
named beneath it (`pl-[30px] text-[12px] text-muted-foreground truncate`: "read file, list dir,
search docs"); live, the current call's name + "…" beside a spinner and the running count in
`text-[12px] text-muted-foreground`. Opening it shows each call's own row, indented `pl-4`. A call
that failed, was refused or asked the person never folds; it keeps its own row.

**Things a call made** render under its row as a compact card (`rounded-lg border border-border/60
bg-card/40`, a `px-3 py-1.5 text-[12.5px]` header line naming the thing and summarizing the change,
icon actions on the right, an optional preview `h-64 border-t`) with a way to open it.

### Asking the person

A call that needs approval holds a card under its row until it is answered (`Reveal`):

```
┌ 🛡 Approval required                         ↑↓ · enter ┐
│ The agent wants to run                                  │
│ delete_records · records:write                          │
│ ┌ { "ids": [12, 14] }                                ┐  │
│ └────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────┤
│ ❯ Yes, run it                                        1  │
│   No, reject and tell the agent why                  2  │
└─────────────────────────────────────────────────────────┘
```

- Card `rounded-lg border border-warning/40 bg-warning/[0.04]`, focusable, keyboard-driven (↑↓,
  enter, 1/2, esc).
- Head `flex items-center gap-2 border-b border-warning/20 px-3.5 py-2`: `ShieldCheck size-3.5
  text-warning`, "Approval required" `text-[12px] font-semibold text-warning`, key hint
  `ml-auto text-[10px] text-muted-foreground/50`.
- Body `px-3.5 py-2.5`: a 12px muted lead line, the tool `font-mono text-[12.5px]
  text-foreground/90` with its capability muted, the input in `max-h-44 overflow-auto rounded-md
  border border-border/60 bg-background/60 px-2.5 py-2 font-mono text-[11px]`.
- Options `border-t border-warning/15 px-2 py-1.5`: rows `rounded-md px-2 py-1.5 text-[12.5px]`, the
  selected one `bg-warning/10 text-foreground` with a `❯` in `text-warning`, others
  `text-muted-foreground`; a mono number hint on the right. Rejecting opens an inline reason input
  and a small warning button.
- Answered, the card folds into a one-line receipt under the row ("Approved by you", "Rejected:
  reason") that stays in the settled turn.

A free-form question from the assistant uses the same card shape with its choices or an input.

### Marks in the thread

- **Compacted history** — a centred rule: `flex items-center gap-3 text-[11px]
  text-muted-foreground/70`, a `h-px flex-1 bg-border` either side of "Earlier messages summarized"
  and a "View summary" text button.
- **Stopped** — in place of the receipt row: a filled square + "Stopped" in `text-[12px]
  text-muted-foreground`, and the Trace button.
- **An error reply** — the reply's text in `text-destructive/80 italic`, nothing else.

## The composer

```
┌─────────────────────────────────────────────────────────────┐
│ Ask anything…                                                │
│                                                              │
│ [+]  [Model name  high ▾] [Tools 4 ▾]                  (↑)   │
└─────────────────────────────────────────────────────────────┘
  🛡 Ask before writing ▾                              ◔ 42%
```

- Under the thread: `shrink-0 px-4 pt-2 pb-5`, inner `mx-auto w-full max-w-3xl`.
- **Surface**: `rounded-xl border border-border/60 bg-card shadow-xs transition-colors
  focus-within:border-primary/50`, padding `pt-3 pr-2.5 pb-2.5 pl-3`, `flex flex-col gap-1.5`.
  Dragging a file over it tints the border `border-primary/50`.
- **Field**: an auto-growing textarea, `resize-none bg-transparent px-1 py-0.5 text-[14px] leading-6
  outline-none placeholder:text-muted-foreground`, `min-h-11` (a roomier `min-h-16` on a new chat),
  capped at a max height after which it scrolls. Enter sends, Shift+Enter breaks a line.
- **Control row** `flex items-center gap-1`: an attach button (`size-[30px] rounded-lg
  text-muted-foreground hover:bg-accent`, `Plus size-4`), then pickers, then send.
- **Pickers** are pill buttons that open popovers upward: `flex h-[30px] items-center gap-1.5
  rounded-lg px-2.5 text-[13px] text-foreground/85 hover:bg-accent data-[state=open]:bg-accent`
  — the current value (`font-medium`), a muted qualifier ("high", "4"), `ChevronDown size-3.5`. Their
  menus list one-line rows (mark, name, muted fact, a `Check text-primary` on the current one) with
  a footer for settings.
- **Send**: `size-[30px] rounded-full`, `ArrowUp size-4 strokeWidth 2.25`; `bg-primary
  text-primary-foreground` when there is something to send, `bg-accent text-muted-foreground/70`
  when not. While a turn runs it becomes **Stop** (a filled `Square size-3` on `bg-primary`), and a
  message typed meanwhile queues.
- **Queued messages** sit just above the composer: `mb-2 rounded-xl border border-border/60
  bg-muted/40 px-3 py-2`, each a `text-[13px]` line with a remove button, and a footnote "Sends when
  this reply finishes" at `text-[11.5px] text-muted-foreground`.
- **Footer strip** (optional, for settings that ride along with the chat): the surface sits inside
  a tray `rounded-2xl bg-accent/40 p-1`, and under it a `h-[30px] px-3 text-[12px]
  text-muted-foreground` strip — e.g. a permission picker on the left (`h-6 rounded-md px-1.5`
  trigger) and a context meter on the right (a `size-3.5` ring: track `stroke-border`, fill
  `stroke-muted-foreground`, `stroke-warning` past 85%, with the percentage).
- Attachments pending upload show as chips above the field inside the surface, with a spinner
  while uploading and an `X` to remove.

## A new chat

The same composer element in the same place in the tree; only what surrounds it changes.

- The column centres: `mx-auto mt-auto flex w-full max-w-3xl flex-col items-center gap-3.5 px-2
  pb-7 text-center` — the product mark at `size-8`, then a question at `text-[22px] font-medium
  tracking-tight` ("What should we work on?") — and the composer under it with `mb-auto`.
- No header border, no title (a new chat has none until its first turn names it).
- An optional ambient backdrop may drift slowly behind it; it reacts to typing, never to the mouse
  beyond a faint brighten, and stops entirely once the first message sends. Under reduced motion
  it draws one still frame.
- When the first message sends, the composer glides (FLIP) from under the heading to the foot of
  the thread while the thread fades in; focus stays in the field.

## Chats in the sidebar

Under the navigation, the person's chats:

- Heading `flex h-9 items-center px-4.5 text-[12px] font-medium text-muted-foreground` "Chats".
- Pinned chats first under a pin glyph, then the rest by day: "Today", "Yesterday", "Previous 7
  days", "Older" (`px-2.5 pt-3 pb-1 text-[11.5px] text-muted-foreground`), in the viewer's time zone.
- Row `group relative flex h-8 items-center rounded-lg text-[13px]`: idle `text-foreground/80
  hover:bg-sidebar-accent/60`, active `bg-sidebar-accent font-medium text-foreground`, unread
  `font-medium text-foreground`. The title truncates with `pr-8` reserved on the right.
- The right edge holds a status mark (`absolute right-2.5 size-3`): a `Loader2 size-3 animate-spin`
  while working, a `size-1.5` warning dot while it waits on the person, then a destructive or
  success dot once a turn finished unseen. On hover the mark gives its place to a kebab (`size-6
  rounded-md`) with the chat's menu.
- Rows glide to new places when a chat is pinned or moves up (list motion); a new chat's title
  streams into its row as the model writes it.

## Words

- Name tools as they are called (`read file`, `search docs`); never decorate with verbs the system
  did not say ("Crunching…").
- Fold titles are counts: "12 tool calls", "3 tool calls · 1 running".
- The new-chat question is one short line. Placeholders are plain: "Ask anything…", "Reply…".
- A chat's title is written by the model after the first turn and streams into place; never show
  the first words of the message as a stand-in.

import type { ReactNode } from "react";
import { Loader2 } from "lucide-react";
import type { LinkComponent } from "../../link";
import { cn } from "../../utils";

/** Where a chat stands, for the mark at the end of its row. */
export type ChatRowState = "idle" | "working" | "waiting" | "failed" | "finished";

/** Props for {@link ChatListItem}. */
export interface ChatListItemProps {
  title: string;
  href: string;
  /** The chat on screen. */
  active?: boolean;
  /** A turn ended while the chat was not on screen. */
  unread?: boolean;
  state?: ChatRowState;
  /** The chat's menu trigger, revealed on hover in the mark's place. */
  menu?: ReactNode;
  linkComponent?: LinkComponent;
}

/**
 * One chat in the sidebar: its title, and at its end a mark for what it is doing — a spinner while
 * working, a warning dot while it waits on its person, a red or green dot for an unseen outcome —
 * which hands its place to the menu on hover.
 */
export function ChatListItem({ title, href, active = false, unread = false, state = "idle", menu, linkComponent }: ChatListItemProps) {
  const Link = linkComponent ?? "a";
  const seen = !unread || active;
  const mark =
    state === "working" ? (
      <Loader2 className="size-3 animate-spin text-muted-foreground" />
    ) : state === "waiting" ? (
      <span className="size-1.5 rounded-full bg-warning" />
    ) : !seen && state === "failed" ? (
      <span className="size-1.5 rounded-full bg-destructive" />
    ) : !seen && state === "finished" ? (
      <span className="size-1.5 rounded-full bg-success" />
    ) : null;

  return (
    <div
      data-slot="chat-list-item"
      className={cn(
        "group relative flex h-8 items-center rounded-lg text-[13px] transition-colors",
        active ? "bg-sidebar-accent text-foreground" : "text-foreground/80 hover:bg-sidebar-accent/60 hover:text-foreground",
        (active || !seen) && "font-medium text-foreground",
      )}
    >
      <Link href={href} className="flex h-full min-w-0 flex-1 items-center rounded-lg pr-8 pl-2.5 outline-none focus-visible:ring-1 focus-visible:ring-ring">
        <span className="truncate">{title}</span>
      </Link>
      {mark && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute right-2.5 flex size-3 items-center justify-center transition-opacity",
            menu && "group-focus-within:opacity-0 group-hover:opacity-0",
          )}
        >
          {mark}
        </span>
      )}
      {menu && (
        <div className="absolute right-1 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 has-[[data-state=open]]:opacity-100">
          {menu}
        </div>
      )}
    </div>
  );
}

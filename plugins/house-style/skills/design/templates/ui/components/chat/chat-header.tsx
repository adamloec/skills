import type { ReactNode } from "react";
import { cn } from "../../utils";

/**
 * The bar over a chat: its title (a button that opens the chat's menu), small markers, and the
 * chat's panel buttons on the right. A new chat has no title and no rule under the bar.
 */
export function ChatHeader({ title, markers, actions }: { title?: ReactNode; markers?: ReactNode; actions?: ReactNode }) {
  return (
    <div data-slot="chat-header" className={cn("flex h-12 shrink-0 items-center gap-1 px-2.5", title != null && "border-b border-sidebar-border")}>
      {title}
      {markers}
      {actions && <div className="ml-auto flex shrink-0 items-center gap-0.5">{actions}</div>}
    </div>
  );
}

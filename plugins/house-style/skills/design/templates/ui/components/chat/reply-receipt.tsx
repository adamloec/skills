import type { ReactNode } from "react";
import { ListTree } from "lucide-react";

/**
 * The row under a finished reply: its actions (copy) and the way into its trace on the left, its
 * figures ("12.4k tokens · $0.03") on the right, each only when there is something to show.
 */
export function ReplyReceipt({ actions, onOpenTrace, figures }: { actions?: ReactNode; onOpenTrace?: () => void; figures?: string }) {
  return (
    <div data-slot="reply-receipt" className="-ml-1.5 flex items-center gap-0.5">
      {actions}
      {onOpenTrace && (
        <button
          type="button"
          onClick={onOpenTrace}
          className="flex h-7 items-center gap-1.5 rounded-md px-2 text-[12px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <ListTree className="size-3.5" />
          Trace
        </button>
      )}
      {figures && <span className="ml-auto text-[11.5px] text-muted-foreground tabular-nums">{figures}</span>}
    </div>
  );
}

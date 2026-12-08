import type { ReactNode } from "react";

/**
 * The person's message: a right-aligned bubble, then its actions (copy, edit, retry), shown on
 * hover and always on a touch screen.
 */
export function UserMessage({ children, actions }: { children: ReactNode; actions?: ReactNode }) {
  return (
    <div data-slot="user-message" className="group flex flex-col gap-1">
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl bg-accent/70 px-4 py-2.5 text-[14px] leading-relaxed whitespace-pre-wrap text-foreground">
          {children}
        </div>
      </div>
      {actions && (
        <div className="-mr-1 flex justify-end gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100">
          {actions}
        </div>
      )}
    </div>
  );
}

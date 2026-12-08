import type { ReactNode } from "react";

/**
 * The scrolling thread: anchored to the bottom (`flex-col-reverse`), no scrollbar, its turns in a
 * centred `max-w-3xl` column spaced `gap-7`. A browser keeps a reverse column pinned to the newest
 * line as it grows, and holds the reader's place once they scroll up.
 */
export function ChatThread({ children }: { children: ReactNode }) {
  return (
    <div data-slot="chat-thread" className="scrollbar-none flex min-h-0 flex-1 flex-col-reverse overflow-y-auto [overflow-anchor:none]">
      <div className="mx-auto mb-auto flex w-full max-w-3xl flex-col gap-7 px-6 py-6">{children}</div>
    </div>
  );
}

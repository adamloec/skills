import type { ReactNode } from "react";

/**
 * One reply: no bubble, no avatar, no name. Its steps in order (reasoning, tool rows, text), then
 * the receipt row once it is finished, fading in.
 */
export function AssistantTurn({ children, receipt }: { children: ReactNode; receipt?: ReactNode }) {
  return (
    <div data-slot="assistant-turn" className="flex flex-col gap-2.5">
      <div className="flex min-w-0 flex-col gap-3 text-[14px] leading-relaxed text-foreground">{children}</div>
      {receipt && <div className="animate-fade-in">{receipt}</div>}
    </div>
  );
}

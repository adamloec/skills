/** Three dots pulsing in turn: the assistant is working on what comes next. */
export function ThinkingDots() {
  return (
    <div data-slot="thinking-dots" aria-label="Working" className="flex items-center gap-1 py-1">
      <span className="size-1.5 animate-thinking rounded-full bg-primary/40" />
      <span className="size-1.5 animate-thinking rounded-full bg-primary/40" />
      <span className="size-1.5 animate-thinking rounded-full bg-primary/40" />
    </div>
  );
}

import { cn } from "../utils";

/** Props for {@link FilterChip}. */
export interface FilterChipProps {
  label: string;
  /** Matches under this filter. Omit for a chip with no count. */
  count?: number;
  /** Whether this filter is applied. Controlled: the chip never toggles itself. */
  active: boolean;
  onClick: () => void;
  /** Fill class for a leading dot carrying the filter's tone, e.g. `"bg-warning"`. */
  dot?: string;
  className?: string;
}

/** A toggleable filter with a monospaced count, for a list's pinned controls. */
export function FilterChip({ label, count, active, onClick, dot, className }: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      data-slot="filter-chip"
      className={cn(
        "flex h-7 items-center gap-1.5 rounded-md px-2.5 text-[12px] font-medium transition-colors",
        active ? "bg-accent text-foreground" : "text-muted-foreground/60 hover:bg-accent/50 hover:text-foreground/80",
        className,
      )}
    >
      {dot && <span className={cn("size-1.5 rounded-full", dot)} />}
      {label}
      {count != null && (
        <span className={cn("font-mono text-[10px] tabular-nums", active ? "text-muted-foreground/70" : "text-muted-foreground/40")}>
          {count}
        </span>
      )}
    </button>
  );
}

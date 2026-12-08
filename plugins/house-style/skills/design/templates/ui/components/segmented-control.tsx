"use client";

import { cn } from "../utils";

/** One choice in a `SegmentedControl`. */
export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

/**
 * Two to four short, mutually exclusive choices side by side, the chosen one raised. Controlled.
 *
 * @param label - The group's accessible name.
 */
export function SegmentedControl<T extends string>({
  value,
  onValueChange,
  options,
  label,
  disabled,
  className,
}: {
  value: T;
  onValueChange: (value: T) => void;
  options: SegmentedOption<T>[];
  label: string;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("inline-flex w-fit shrink-0 gap-0.5 rounded-[7px] border border-border bg-background/60 p-0.5", className)}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          disabled={disabled}
          onClick={() => onValueChange(option.value)}
          className={cn(
            "h-6 rounded-[5px] px-2.5 text-[12px] font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50",
            option.value === value ? "bg-accent text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground/85",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

"use client";

import { Search, X } from "lucide-react";
import { cn } from "../utils";

/**
 * The inline search every list uses: a glyph, a borderless field that widens while focused, and a
 * clear button once there is something to clear. Controlled; `placeholder` is its accessible name.
 */
export function SearchField({
  value,
  onChange,
  placeholder,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  className?: string;
}) {
  return (
    <div data-slot="search-field" className={cn("group/search flex items-center", className)}>
      <Search className="size-4 shrink-0 text-muted-foreground/40 transition-colors group-focus-within/search:text-muted-foreground/70" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-48 bg-transparent py-1 pr-1 pl-2 text-[13px] text-foreground outline-none transition-[width] duration-base placeholder:text-muted-foreground/40 focus:w-60"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="shrink-0 rounded p-0.5 text-muted-foreground/40 transition-colors hover:text-foreground"
        >
          <X className="size-3.5" />
        </button>
      )}
    </div>
  );
}

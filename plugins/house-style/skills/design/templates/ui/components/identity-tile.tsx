import type { ComponentType } from "react";
import { cn } from "../utils";

/** The two identity hues a first-class kind of object can wear. */
export const IDENTITY_TONES = {
  brand: { tile: "border-brand-soft-foreground/25 bg-brand-soft", glyph: "text-brand-soft-foreground" },
  violet: { tile: "border-violet-soft-foreground/25 bg-violet-soft", glyph: "text-violet-soft-foreground" },
} as const;

/**
 * A kind's glyph in its tinted square: the same mark on its list row, its empty state and its
 * pickers, so the object is recognisable everywhere.
 *
 * @param size - `md` leads a list row; `lg` heads an empty state.
 */
export function IdentityTile({
  icon: Icon,
  tone = "brand",
  size = "md",
  className,
}: {
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  tone?: keyof typeof IDENTITY_TONES;
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <span
      data-slot="identity-tile"
      className={cn(
        "flex shrink-0 items-center justify-center border",
        size === "lg" ? "size-12 rounded-xl" : "size-9 rounded-lg",
        IDENTITY_TONES[tone].tile,
        className,
      )}
    >
      <Icon className={cn(size === "lg" ? "size-5" : "size-4", IDENTITY_TONES[tone].glyph)} strokeWidth={size === "lg" ? 1.5 : 1.75} />
    </span>
  );
}

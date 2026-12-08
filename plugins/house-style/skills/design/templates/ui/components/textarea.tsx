import type { ComponentProps } from "react";
import { cn } from "../utils";

/** The multiline text input: `Input`'s treatment, growing downward. */
export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-24 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs transition-all placeholder:text-muted-foreground hover:border-foreground/20 hover:bg-accent/40 focus-visible:border-ring/50 focus-visible:ring-1 focus-visible:ring-ring/50 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive/50",
        className,
      )}
      {...props}
    />
  );
}

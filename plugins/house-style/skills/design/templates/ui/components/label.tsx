import type { ComponentProps } from "react";
import { cn } from "../utils";

/** A form label. Dims itself when the `peer` input it names is disabled. */
export function Label({ className, ...props }: ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        "text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className,
      )}
      {...props}
    />
  );
}

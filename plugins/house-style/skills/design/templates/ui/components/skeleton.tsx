import type { ComponentProps } from "react";
import { cn } from "../utils";

/** A pulsing placeholder block. Size it with `className` to match what it stands in for. */
export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="skeleton" className={cn("animate-pulse rounded-md bg-accent", className)} {...props} />;
}

"use client";

import type { ComponentProps } from "react";
import { Tooltip as TooltipPrimitive } from "radix-ui";
import { cn } from "../utils";

/**
 * Shared timing for every tooltip beneath it; mount once near the root.
 *
 * The first open waits 300ms so hovers are deliberate; moving between siblings opens instantly.
 * Content is not hoverable, so a hint over the next row never intercepts the pointer.
 */
export function TooltipProvider({
  delayDuration = 300,
  disableHoverableContent = true,
  ...props
}: ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      delayDuration={delayDuration}
      disableHoverableContent={disableHoverableContent}
      {...props}
    />
  );
}

/** One tooltip: pairs a `TooltipTrigger` with a `TooltipContent`. */
export function Tooltip(props: ComponentProps<typeof TooltipPrimitive.Root>) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />;
}

/** What the tooltip describes. Pass `asChild` to keep your own element. */
export function TooltipTrigger(props: ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

/**
 * The hint: a quiet elevated surface with a hairline border, 6px from its trigger, no arrow.
 */
export function TooltipContent({
  className,
  sideOffset = 6,
  children,
  ...props
}: ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          "z-50 w-fit max-w-[280px] origin-(--radix-tooltip-content-transform-origin) animate-anchored rounded-md border border-border bg-popover px-2.5 py-1 text-[11px] leading-relaxed font-medium text-balance text-popover-foreground shadow-md select-none",
          className,
        )}
        {...props}
      >
        {children}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
}

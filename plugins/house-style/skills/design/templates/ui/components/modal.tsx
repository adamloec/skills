"use client";

import type { ComponentProps, ReactNode } from "react";
import { X } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { cn } from "../utils";

/** Props for {@link Modal}. */
export interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** A `ModalHeader`, a `ModalBody` and a `ModalFooter`. */
  children: ReactNode;
  /** Content width in pixels, clamped to the window with a 24px gutter. */
  width?: number;
  className?: string;
}

/**
 * The centred editing surface: a scrim with a soft blur, then a bordered card in the page color
 * that rises in. Shares its header, body and footer with the side panel, so a body ports between
 * the two.
 */
export function Modal({ open, onOpenChange, children, width = 640, className }: ModalProps) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          data-slot="modal-overlay"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[6px] data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in"
        />
        <DialogPrimitive.Content
          data-slot="modal-content"
          className={cn(
            "fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100vh-96px)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-xl border border-border bg-sidebar shadow-lg data-[state=closed]:animate-dialog-out data-[state=open]:animate-dialog-in",
            className,
          )}
          style={{ width: `min(${width}px, calc(100vw - 48px))` }}
        >
          {children}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

/** The title bar: the caller's icon chip and title, then the close button. */
export function ModalHeader({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="modal-header"
      className={cn("flex shrink-0 items-center justify-between border-b border-border px-5 py-3", className)}
      {...props}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">{children}</div>
      <DialogPrimitive.Close className="rounded-md p-1.5 text-muted-foreground/70 transition-colors hover:bg-accent hover:text-foreground focus:outline-none">
        <X className="size-4" />
        <span className="sr-only">Close</span>
      </DialogPrimitive.Close>
    </div>
  );
}

/** The padded, scrolling body. */
export function ModalBody({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="modal-body" className={cn("min-h-0 flex-1 overflow-y-auto px-5 py-4", className)} {...props} />;
}

/** The pinned action row: a quiet Cancel, then the primary action. */
export function ModalFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="modal-footer"
      className={cn("flex shrink-0 items-center justify-end gap-2 border-t border-border px-5 py-3", className)}
      {...props}
    />
  );
}

/** The modal's accessible name, inside a `ModalHeader`. */
export function ModalTitle({ className, ...props }: ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="modal-title"
      className={cn("text-[13px] font-semibold tracking-[-0.01em] text-foreground", className)}
      {...props}
    />
  );
}

/** The line under a `ModalTitle`. */
export function ModalDescription({ className, ...props }: ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="modal-description"
      className={cn("mt-0.5 text-[11px] text-muted-foreground", className)}
      {...props}
    />
  );
}

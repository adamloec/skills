"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { AlertTriangle } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { cn } from "../utils";

/** What one confirmation asks. */
export interface ConfirmRequest {
  /** Verb and noun: "Delete project". */
  title: string;
  /** The thing's name in quotes, what happens, and what cannot be undone. */
  description?: string;
  /** The action's label: "Delete". */
  confirmLabel?: string;
  /** Red action and a warning glyph, for something that destroys. */
  destructive?: boolean;
}

/** Ask for a confirmation; resolves true when confirmed. */
export type Confirm = (request: ConfirmRequest) => Promise<boolean>;

/** The mounted provider's `confirm`. */
export const ConfirmContext = createContext<Confirm | null>(null);

/** Read `confirm` from the nearest `ConfirmProvider`. */
export function useConfirm(): Confirm {
  const confirm = useContext(ConfirmContext);
  if (!confirm) throw new Error("useConfirm needs a ConfirmProvider above it");
  return confirm;
}

/**
 * Mounts the one confirmation dialog the app uses, so no page carries its own dialog state.
 *
 * A compact dialog: a warning glyph when destructive, a 14px title, the consequence, then a quiet
 * Cancel and the action in a footer strip.
 */
export function ConfirmProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<ConfirmRequest | null>(null);
  const [open, setOpen] = useState(false);
  const resolver = useRef<((ok: boolean) => void) | null>(null);

  const confirm = useCallback<Confirm>((next) => {
    setRequest(next);
    setOpen(true);
    return new Promise<boolean>((resolve) => {
      resolver.current = resolve;
    });
  }, []);

  const settle = (ok: boolean) => {
    resolver.current?.(ok);
    resolver.current = null;
    setOpen(false);
  };

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      <DialogPrimitive.Root open={open} onOpenChange={(next) => !next && settle(false)}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[6px] data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in" />
          <DialogPrimitive.Content className="fixed inset-0 z-50 m-auto h-fit w-[calc(100vw-48px)] max-w-md overflow-hidden rounded-xl border border-border bg-sidebar shadow-lg data-[state=closed]:animate-dialog-out data-[state=open]:animate-dialog-in">
            <div className="flex items-start gap-3 px-6 pt-6 pb-5">
              {request?.destructive && (
                <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                  <AlertTriangle className="size-4" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <DialogPrimitive.Title className="text-[14px] font-semibold tracking-[-0.01em] text-foreground">
                  {request?.title}
                </DialogPrimitive.Title>
                <DialogPrimitive.Description
                  className={cn("mt-1.5 text-[12px] leading-relaxed text-muted-foreground", !request?.description && "sr-only")}
                >
                  {request?.description ?? request?.title}
                </DialogPrimitive.Description>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 border-t border-border px-6 py-3.5">
              <button
                type="button"
                onClick={() => settle(false)}
                className="rounded-md px-3 py-1.5 text-[12px] font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                Cancel
              </button>
              <button
                type="button"
                autoFocus
                onClick={() => settle(true)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-[12px] font-semibold transition-colors",
                  request?.destructive
                    ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    : "bg-primary text-primary-foreground hover:bg-primary/90",
                )}
              >
                {request?.confirmLabel ?? "Confirm"}
              </button>
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </ConfirmContext.Provider>
  );
}

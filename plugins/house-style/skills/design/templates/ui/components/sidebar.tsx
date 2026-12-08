"use client";

import type { ComponentType, ReactNode } from "react";
import { Ellipsis } from "lucide-react";
import type { LinkComponent } from "../link";
import { cn } from "../utils";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./dropdown-menu";

/** One destination in the sidebar. */
export interface SidebarEntry {
  label: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
  /** Whether the current address is this page or under it. */
  active?: boolean;
}

/** The shared shape of a sidebar row: idle, hover and active. */
export const SIDEBAR_ROW =
  "flex h-8 w-full items-center gap-2.5 rounded-lg px-3 text-[13px] font-medium outline-none transition-colors focus-visible:ring-1 focus-visible:ring-ring";

/** One sidebar row: a glyph and a label, brand-tinted while active. */
export function SidebarItem({ entry, linkComponent }: { entry: SidebarEntry; linkComponent?: LinkComponent }) {
  const Link = linkComponent ?? "a";
  const Icon = entry.icon;
  return (
    <Link
      href={entry.href}
      className={cn(
        SIDEBAR_ROW,
        entry.active ? "bg-primary/10 text-primary" : "text-foreground/80 hover:bg-sidebar-accent hover:text-foreground",
      )}
    >
      <Icon className="size-4 shrink-0" />
      <span className="min-w-0 truncate">{entry.label}</span>
    </Link>
  );
}

/** Props for {@link Sidebar}. */
export interface SidebarProps {
  /** The product's mark, `size-[22px]`. */
  mark: ReactNode;
  productName: string;
  homeHref: string;
  /** Pinned pages. */
  entries: SidebarEntry[];
  /** Secondary pages, behind a "More" row. */
  more?: SidebarEntry[];
  /** The account row, pinned at the foot. */
  footer?: ReactNode;
  linkComponent?: LinkComponent;
  /** Lists under the navigation: recent items, pinned things. Scrolls on its own. */
  children?: ReactNode;
}

/**
 * The left frame: the product, its pages, the person's lists and their account. The only chrome
 * the app has; there is no top bar.
 */
export function Sidebar({ mark, productName, homeHref, entries, more = [], footer, linkComponent, children }: SidebarProps) {
  const Link = linkComponent ?? "a";
  const moreActive = more.some((entry) => entry.active);
  return (
    <aside className="relative flex h-full w-[264px] shrink-0 flex-col overflow-hidden border-r border-sidebar-border bg-sidebar">
      <div className="flex h-12 shrink-0 items-center gap-1 px-2.5">
        <Link href={homeHref} className="flex min-w-0 flex-1 items-center gap-2 pl-1 transition-opacity hover:opacity-80">
          {mark}
          <span className="truncate text-[15px] font-semibold tracking-tight text-foreground">{productName}</span>
        </Link>
      </div>

      <nav className="shrink-0 space-y-0.5 px-2 pb-2">
        {entries.map((entry) => (
          <SidebarItem key={entry.href} entry={entry} linkComponent={linkComponent} />
        ))}
        {more.length > 0 && (
          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                SIDEBAR_ROW,
                moreActive ? "bg-primary/10 text-primary" : "text-foreground/80 hover:bg-sidebar-accent hover:text-foreground",
              )}
            >
              <Ellipsis className="size-4 shrink-0" />
              <span>More</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="right" align="start" className="min-w-48">
              {more.map((entry) => {
                const Icon = entry.icon;
                return (
                  <DropdownMenuItem key={entry.href} asChild className="gap-2 text-[13px]">
                    <Link href={entry.href}>
                      <Icon className="size-3.5" />
                      {entry.label}
                    </Link>
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </nav>

      <div className="flex min-h-0 flex-1 flex-col">{children}</div>

      {footer && <div className="shrink-0 border-t border-sidebar-border p-2">{footer}</div>}
    </aside>
  );
}

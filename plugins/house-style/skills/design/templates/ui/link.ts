import type { ComponentType, ReactNode } from "react";

/**
 * The host framework's link component, injected so ui never imports a router.
 *
 * Pass Next's `Link` (or any component taking these props); a plain anchor is used without one.
 */
export type LinkComponent = ComponentType<{
  href: string;
  className?: string;
  children?: ReactNode;
  "aria-label"?: string;
}>;

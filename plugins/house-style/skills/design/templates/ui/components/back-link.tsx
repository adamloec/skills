import type { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import type { LinkComponent } from "../link";

/** The way back from a detail page to its list, named for the list: "All runs". */
export function BackLink({ href, children, linkComponent }: { href: string; children: ReactNode; linkComponent?: LinkComponent }) {
  const Link = linkComponent ?? "a";
  return (
    <Link
      href={href}
      className="flex w-fit items-center gap-1.5 text-[12.5px] text-muted-foreground transition-colors hover:text-foreground/80"
    >
      <ChevronLeft className="size-3.5" />
      {children}
    </Link>
  );
}

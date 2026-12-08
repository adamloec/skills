import type { ReactNode } from "react";
import { cn } from "../../utils";

/**
 * Rendered reply text: paragraphs, lists, inline and block code, quotes, headings, tables and links
 * in the reply's own 14px rhythm. Wrap a markdown renderer's output in it; it styles plain elements,
 * so the renderer needs no component overrides.
 */
export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      data-slot="prose"
      className={cn(
        "min-w-0 text-[14px] leading-relaxed text-foreground",
        "[&_p]:mb-3 [&_p:last-child]:mb-0 [&_strong]:font-semibold [&_em]:text-foreground/90",
        "[&_a]:text-primary [&_a]:underline [&_a]:decoration-primary/30 [&_a]:underline-offset-2 hover:[&_a]:decoration-primary/50",
        "[&_ul]:mb-3 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_ol]:mb-3 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_li]:pl-0.5",
        "[&_blockquote]:mb-3 [&_blockquote]:border-l-2 [&_blockquote]:border-primary/30 [&_blockquote]:pl-3 [&_blockquote]:text-muted-foreground",
        "[&_:not(pre)>code]:rounded-md [&_:not(pre)>code]:bg-accent [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:text-[12px] [&_:not(pre)>code]:text-primary/90",
        "[&_pre]:mb-3 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:border-border [&_pre]:bg-muted [&_pre]:p-3 [&_pre]:text-[12px]",
        "[&_h1]:mb-3 [&_h1]:text-base [&_h1]:font-semibold [&_h2]:mb-2 [&_h2]:text-[14px] [&_h2]:font-semibold [&_h3]:mb-2 [&_h3]:text-[13px] [&_h3]:font-semibold",
        "[&_hr]:my-4 [&_hr]:border-border [&_table]:mb-3 [&_table]:w-full [&_table]:text-[12px]",
        "[&_th]:border [&_th]:border-border [&_th]:bg-accent/40 [&_th]:px-2.5 [&_th]:py-1.5 [&_th]:text-left [&_th]:font-medium [&_td]:border [&_td]:border-border [&_td]:px-2.5 [&_td]:py-1.5 [&_td]:text-muted-foreground",
        className,
      )}
    >
      {children}
    </div>
  );
}

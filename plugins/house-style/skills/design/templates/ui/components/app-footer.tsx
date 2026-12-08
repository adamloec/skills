/** The quiet line every page ends on: the product and the release it runs. */
export function AppFooter({ productName, version }: { productName: string; version?: string }) {
  return (
    <footer
      data-slot="app-footer"
      className="border-t border-border/40 pt-3.5 pb-6 font-mono text-[11.5px] text-muted-foreground/60 tabular-nums"
    >
      {version ? `${productName} ${version}` : productName}
    </footer>
  );
}

/** The pulsing dot after the last word of text that is still being written. */
export function StreamingCaret() {
  return <span aria-hidden className="ml-0.5 inline-block size-1.5 animate-pulse rounded-full bg-primary/60" />;
}

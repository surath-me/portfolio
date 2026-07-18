type RevealFooterProps = {
  footer: React.ReactNode;
  children: React.ReactNode;
};

// Footer follows the content normally (no overlap) with position: sticky + bottom-0. As the
// content's own bottom edge starts entering the viewport from below, the footer "catches" at
// the bottom of the viewport instead of continuing to scroll past — so it reveals progressively
// as the content scrolls up and away, rather than sliding into view like a normal section.
export function RevealFooter({ footer, children }: RevealFooterProps) {
  return (
    <>
      <div className="relative z-10">{children}</div>
      <div className="sticky bottom-0 z-0">{footer}</div>
    </>
  );
}

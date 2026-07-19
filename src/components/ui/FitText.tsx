"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";

type FitTextProps = {
  /** Upper bound in px — the text never renders larger than this, even if the
   * container has room to spare (this is the "desktop" size). */
  maxFontSizePx: number;
  /** Lower bound in px, in case the container gets extremely narrow. */
  minFontSizePx?: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
};

/**
 * Renders `children` as a single line whose font-size is continuously solved
 * for — rather than jumping between breakpoints — so the text always fills
 * the available width, up to `maxFontSizePx`. Below the width where the max
 * size still fits, it scales down smoothly with the container.
 */
export function FitText({ maxFontSizePx, minFontSizePx = 0, className, style, children }: FitTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const [fontSize, setFontSize] = useState(maxFontSizePx);

  const recalculate = useCallback(() => {
    const container = containerRef.current;
    const text = textRef.current;
    if (!container || !text) return;

    const availableWidth = container.clientWidth;
    const naturalWidth = text.scrollWidth;
    const currentFontSize = parseFloat(getComputedStyle(text).fontSize) || maxFontSizePx;
    if (availableWidth <= 0 || naturalWidth <= 0) return;

    // Text width scales ~linearly with font-size, so back-solve for the size
    // that would make the natural width exactly match the available width.
    const fitted = (availableWidth * currentFontSize) / naturalWidth;
    const next = Math.min(maxFontSizePx, Math.max(minFontSizePx, fitted));

    setFontSize((prev) => (Math.abs(prev - next) > 0.5 ? next : prev));
  }, [maxFontSizePx, minFontSizePx]);

  useLayoutEffect(() => {
    recalculate();

    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => recalculate());
    observer.observe(container);
    return () => observer.disconnect();
  }, [recalculate]);

  return (
    <div ref={containerRef} className="w-full">
      <p
        ref={textRef}
        // `w-max` (width: max-content) is essential, not cosmetic: it keeps this
        // element's own box sized to its content at all times, so `scrollWidth`
        // always reflects the text's true natural width — even once the text
        // shrinks to fit and stops overflowing. Without it, a non-overflowing
        // block-level element reports scrollWidth === clientWidth (its own box
        // width) instead of the content's intrinsic width, which makes the fit
        // calculation below permanently freeze the moment the text first fits
        // (it can never detect there's room to grow again on a later resize).
        className={`w-max whitespace-nowrap ${className ?? ""}`}
        style={{ ...style, fontSize: `${fontSize}px` }}
      >
        {children}
      </p>
    </div>
  );
}

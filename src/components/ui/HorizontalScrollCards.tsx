"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import { containerInset, gap, sectionGapTop } from "@/lib/layout";

type HorizontalScrollCardsProps = {
  /** Rendered above the row, inside the same pinned view — stays on screen with the
   * cards instead of scrolling away before the horizontal scroll starts. */
  header?: React.ReactNode;
  /** Applied to the outer (scroll-distance) wrapper — use this for the entry gap
   * from whatever comes before the section, e.g. `sectionGap`. */
  className?: string;
  /** Overrides the sticky inner box's top padding (defaults to `sectionGapTop`) —
   * use this when a specific instance needs a different entry gap than the shared default. */
  topPaddingClassName?: string;
  children: React.ReactNode;
};

export function HorizontalScrollCards({
  header,
  className,
  topPaddingClassName = sectionGapTop,
  children,
}: HorizontalScrollCardsProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const [scrollDistance, setScrollDistance] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    function measure() {
      if (rowRef.current) {
        const distance = Math.max(rowRef.current.scrollWidth - window.innerWidth, 0);
        setScrollDistance(distance);
      }
      setViewportHeight(window.innerHeight);
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance]);

  if (prefersReducedMotion) {
    return (
      <div className={className}>
        {header}
        <div ref={rowRef} className={`${gap} flex gap-8 overflow-x-auto sm:gap-12 ${containerInset}`}>
          {children}
        </div>
      </div>
    );
  }

  const extraScroll = viewportHeight > 0 ? (scrollDistance / viewportHeight) * 100 : 0;

  return (
    <div ref={wrapperRef} className={className} style={{ height: `calc(100vh + ${extraScroll}vh)` }}>
      {/* The header lives inside this same pinned box as the row, so the whole
          composed view (heading + cards) sticks together on screen first, and only
          then does the row start scrolling horizontally — instead of the heading
          scrolling away above the viewport before the cards even arrive. */}
      <div className={`sticky top-0 flex h-screen flex-col items-start overflow-hidden ${topPaddingClassName}`}>
        {header}
        <motion.div ref={rowRef} style={{ x }} className={`${gap} flex gap-8 sm:gap-12 ${containerInset}`}>
          {children}
        </motion.div>
      </div>
    </div>
  );
}

"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

type ParallaxProps = {
  className?: string;
  /** Rendered behind, moves the least as the section scrolls through the viewport. */
  back: React.ReactNode;
  backClassName?: string;
  /** Rendered in front, travels further than `back` — the speed difference is what
   * reads as depth/parallax. */
  front: React.ReactNode;
  frontClassName?: string;
  /** Vertical travel range in px for each layer across the full scroll pass — set
   * independently so, e.g., the back layer can be pinned static (0) while only the
   * front layer moves. */
  backRange?: number;
  frontRange?: number;
};

// Two layers scrolling at different speeds within the same box, synced to one shared
// scroll-progress value (via useScroll on the wrapping ref) so their relative speed stays
// consistent regardless of how fast/slow the page itself scrolls. Respects
// prefers-reduced-motion (renders both layers static, no movement).
export function Parallax({
  className,
  back,
  backClassName,
  front,
  frontClassName,
  backRange = 0,
  frontRange = 40,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const backY = useTransform(scrollYProgress, [0, 1], [-backRange, backRange]);
  const frontY = useTransform(scrollYProgress, [0, 1], [-frontRange, frontRange]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={prefersReducedMotion ? undefined : { y: backY }} className={backClassName}>
        {back}
      </motion.div>
      <motion.div
        style={prefersReducedMotion ? undefined : { y: frontY }}
        className={frontClassName}
      >
        {front}
      </motion.div>
    </div>
  );
}

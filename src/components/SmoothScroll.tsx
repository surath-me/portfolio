"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { cancelFrame, frame } from "framer-motion";
import Lenis from "lenis";

// Ease-out expo: responds instantly (no ramp-up), then decelerates smoothly
// into rest instead of snapping to a stop.
function easeOutExpo(t: number) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: easeOutExpo,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    // Sync Lenis' update loop with framer-motion's own frame scheduler so that
    // scroll-driven animations (e.g. HorizontalScrollCards) stay perfectly in
    // step with the smoothed scroll position instead of drifting a frame behind.
    function update(data: { timestamp: number }) {
      lenis.raf(data.timestamp);
    }
    frame.update(update, true);

    return () => {
      cancelFrame(update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // This component lives in the root layout, so it (and its one Lenis
  // instance) survives client-side navigation — Lenis never unmounts between
  // pages. Left alone, it keeps whatever scroll position/momentum it had on
  // the previous page, so a new page (e.g. clicking a project card) opens
  // wherever that leftover state settles instead of at its own top. Force an
  // immediate, non-animated jump to the top on every route change so each
  // page always opens at its summary, not mid-scroll.
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

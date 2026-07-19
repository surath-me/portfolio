"use client";

import { useEffect, useState } from "react";

// Matches the `lg:` breakpoint (1024px) used for the desktop tier of the
// site's padding/gap rhythm (see layout.ts) — kept in sync so "desktop-only"
// behavior (e.g. jump-straight-to-the-end card navigation) switches at the
// same width as the desktop-only spacing does.
const DESKTOP_QUERY = "(min-width: 1024px)";

/**
 * True once the viewport is at least the `lg:` breakpoint. Starts `false`
 * (mobile-first, matches SSR) and updates on mount and on resize/rotation.
 */
export function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_QUERY);
    setIsDesktop(mediaQuery.matches);

    function handleChange(event: MediaQueryListEvent) {
      setIsDesktop(event.matches);
    }
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return isDesktop;
}

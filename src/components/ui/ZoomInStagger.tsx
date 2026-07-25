"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type ZoomTile = {
  key: string;
  src: string;
  alt: string;
  /** Position/size as a percentage of the scatter box, matching the source Figma
   * layout exactly — can go negative or exceed 100 for tiles that bleed past the
   * nominal box edge, same as they do in the design. */
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
};

type ZoomInStaggerProps = {
  tiles: ZoomTile[];
  /** Aspect ratio of the scatter box the percentages are relative to, e.g. "1414/1241". */
  boxAspect: string;
  className?: string;
  /** Delay between each tile's reveal, in ms. */
  staggerMs?: number;
};

// Scroll-triggered "zoomed out to zoomed in" reveal for a scattered group of tiles,
// staggered one after another as the group enters view — similar to watchOS's app-grid
// zoom transition. Uses a single IntersectionObserver on the whole group (unlike
// FadeIn, which observes each element independently) so every tile's stagger is timed
// from one shared trigger instant instead of each tile firing based on its own scroll
// position. Tiles are positioned absolutely by percentage (not reflowed into a grid)
// to preserve the exact scattered/overlapping layout from the design at any width.
export function ZoomInStagger({ tiles, boxAspect, className, staggerMs = 100 }: ZoomInStaggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative w-full ${className ?? ""}`} style={{ aspectRatio: boxAspect }}>
      {tiles.map((tile, i) => (
        <div
          key={tile.key}
          className={`motion-reduce:scale-100 motion-reduce:opacity-100 absolute transition-all duration-700 ease-out ${
            isVisible ? "scale-100 opacity-100" : "scale-50 opacity-0"
          }`}
          style={{
            left: `${tile.leftPct}%`,
            top: `${tile.topPct}%`,
            width: `${tile.widthPct}%`,
            height: `${tile.heightPct}%`,
            transitionDelay: isVisible ? `${i * staggerMs}ms` : "0ms",
          }}
        >
          <Image
            src={tile.src}
            alt={tile.alt}
            fill
            sizes="(min-width: 1024px) 40vw, 60vw"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}

"use client";

import { Children, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

import { containerInset } from "@/lib/layout";
import { useIsDesktop } from "@/lib/useIsDesktop";

type HorizontalCardNavProps = {
  children: React.ReactNode;
  className?: string;
  /** When true, the nav buttons jump straight to the first/last card instead
   * of stepping one at a time — desktop only (see `useIsDesktop`). Below the
   * `lg:` breakpoint this is ignored and navigation always steps one card at
   * a time, since jumping straight to the end skips over cards a mobile/
   * tablet viewport can only show one (or two) of at once. */
  jumpToEnds?: boolean;
};

function NavButton({
  direction,
  disabled,
  onClick,
}: {
  direction: "left" | "right";
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={direction === "left" ? "Previous card" : "Next card"}
      onClick={onClick}
      disabled={disabled}
      className="flex size-[60px] shrink-0 items-center justify-center bg-white/[0.08] text-white transition-opacity disabled:opacity-40 enabled:hover:bg-white/[0.14]"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`size-6 ${direction === "left" ? "-rotate-90" : "rotate-90"}`}
      >
        <path
          d="M6 15l6-6 6 6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

function scrollTarget(row: HTMLElement, i: number, count: number) {
  const card = row.children[i] as HTMLElement | undefined;
  if (!card) return 0;

  if (i === 0) {
    // First card: flush with the row's own left inset.
    return 0;
  }
  if (i === count - 1) {
    // Last card: flush with the row's own right inset.
    return row.scrollWidth - row.clientWidth;
  }
  // Middle cards: centered in the viewport.
  return card.offsetLeft + card.offsetWidth / 2 - row.clientWidth / 2;
}

export function HorizontalCardNav({ children, className, jumpToEnds }: HorizontalCardNavProps) {
  const [rowNode, setRowNode] = useState<HTMLDivElement | null>(null);
  const [index, setIndex] = useState(0);
  const count = Children.count(children);
  const isDesktop = useIsDesktop();
  const shouldJumpToEnds = jumpToEnds && isDesktop;

  function scrollToIndex(i: number) {
    const row = rowNode;
    if (!row) return;
    row.scrollTo({ left: scrollTarget(row, i, count), behavior: "smooth" });
  }

  function goTo(next: number) {
    const clamped = Math.max(0, Math.min(count - 1, next));
    setIndex(clamped);
    scrollToIndex(clamped);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(shouldJumpToEnds ? count - 1 : index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(shouldJumpToEnds ? 0 : index - 1);
    }
  }

  return (
    <div className={className}>
      <div
        ref={setRowNode}
        role="group"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className={`flex gap-8 overflow-x-auto scroll-smooth [scrollbar-width:none] sm:gap-10 [&::-webkit-scrollbar]:hidden ${containerInset}`}
      >
        {children}
      </div>

      <div className={`mt-14 flex justify-end gap-3 ${containerInset}`}>
        <NavButton
          direction="left"
          disabled={index === 0}
          onClick={() => goTo(shouldJumpToEnds ? 0 : index - 1)}
        />
        <NavButton
          direction="right"
          disabled={index === count - 1}
          onClick={() => goTo(shouldJumpToEnds ? count - 1 : index + 1)}
        />
      </div>
    </div>
  );
}

type HorizontalCardRowsNavProps = {
  rows: React.ReactNode[][];
  /** Extra class applied only to the first row's scroll track, e.g. a static lead-in inset. */
  leadRowClassName?: string;
};

// Same button + per-row scroll-to-index math as HorizontalCardNav, applied to several
// stacked rows sharing one index. Each row computes its own scroll target independently,
// so rows with different content widths (e.g. a staggered lead-in on the first row) still
// land flush with each other at the first/last stop.
export function HorizontalCardRowsNav({ rows, leadRowClassName }: HorizontalCardRowsNavProps) {
  const rowNodes = useRef<(HTMLDivElement | null)[]>([]);
  const [index, setIndex] = useState(0);
  const count = rows[0]?.length ?? 0;
  // Desktop-only: jump straight to the first/last card. Below `lg:`, the
  // viewport can only show one (or two) cards at a time, so jumping to the
  // end would skip over everything in between — step one card at a time
  // instead, same as the plain (non-jumpToEnds) HorizontalCardNav.
  const isDesktop = useIsDesktop();

  function scrollToIndex(i: number) {
    rowNodes.current.forEach((row) => {
      if (!row) return;
      row.scrollTo({ left: scrollTarget(row, i, count), behavior: "smooth" });
    });
  }

  function goTo(next: number) {
    const clamped = Math.max(0, Math.min(count - 1, next));
    setIndex(clamped);
    scrollToIndex(clamped);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(isDesktop ? count - 1 : index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(isDesktop ? 0 : index - 1);
    }
  }

  return (
    <div>
      <div
        role="group"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="flex flex-col gap-6"
      >
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            ref={(node) => {
              rowNodes.current[rowIndex] = node;
            }}
            className={`flex gap-8 overflow-x-auto scroll-smooth [scrollbar-width:none] sm:gap-10 [&::-webkit-scrollbar]:hidden ${rowIndex === 0 ? leadRowClassName ?? containerInset : containerInset}`}
          >
            {row}
          </div>
        ))}
      </div>

      <div className={`mt-14 flex justify-end gap-3 ${containerInset}`}>
        <NavButton
          direction="left"
          disabled={index === 0}
          onClick={() => goTo(isDesktop ? 0 : index - 1)}
        />
        <NavButton
          direction="right"
          disabled={index === count - 1}
          onClick={() => goTo(isDesktop ? count - 1 : index + 1)}
        />
      </div>
    </div>
  );
}

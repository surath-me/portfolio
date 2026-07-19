// The standard page container: centers content and caps it at 1420px, with
// the same three-tier left/right gutter as everything else (16px mobile /
// 24px tablet / 32px desktop). Shared by every section and case-study page
// that isn't full-bleed — Contact is the one exception, which needs its own
// wider max-width and gutters for its two-column layout.
export const container = "mx-auto w-full max-w-[1420px] px-4 sm:px-6 lg:px-8";

// Matches `container` above: the same left/right gap the rest of the page
// uses. Any full-bleed horizontally scrolling row should use this so its
// first/last card lines up with the section headings above it, instead of a
// fixed small padding. Defined as real CSS in globals.css (see
// .hz-scroll-inset) — a Tailwind arbitrary variant + nested-calc arbitrary
// value combination silently failed to generate any rule at all.
export const containerInset = "hz-scroll-inset";

// Three-tier vertical rhythm shared by every page — mobile (base) / tablet
// (sm: 640px) / desktop (lg: 1024px). `gap` is for closely related content
// (an image following its own heading/caption, a nav strip directly under
// the heading that introduces it) — 48px mobile / 80px tablet / 128px
// desktop. `sectionGap` is for the transition into a new named section (the
// block holding a major "<h2>" heading like "Problem Definition" or "The
// Process") — double that at every tier, 96px / 160px / 256px — so major
// breaks read clearly distinct from the tighter groupings within a section.
// Mobile and tablet were both trimmed down from the old two-tier scale
// (which reused the full desktop value from md: 768px up, i.e. for most
// tablet widths too) since that read as too much breathing room below
// desktop. Replaces the old per-page gap50/100/150/.../300 scales, which had
// drifted to five-plus different values across the three case-study pages.
export const gap = "mt-12 sm:mt-20 lg:mt-32";
export const sectionGap = "mt-24 sm:mt-40 lg:mt-64";

// Same rhythm as `gap`, applied as a <section>'s own top+bottom padding.
export const sectionPadding = "py-12 sm:py-20 lg:py-32";

// Extra breathing room specifically after "Problem Definition" on every
// case-study page: it's a short, self-contained statement rather than a full
// block of imagery, so it gets its own bottom padding (same rhythm as `gap`)
// on top of the next block's usual `gap`, instead of sitting flush against
// whatever follows it.
export const gapBottom = "pb-12 sm:pb-20 lg:pb-32";

// Same rhythm as `sectionGap`, applied as top padding instead of top margin
// — for a pinned/sticky section (e.g. HorizontalScrollCards) where the entry
// gap needs to live *inside* the sticky box as padding, not as margin on the
// box itself.
export const sectionGapTop = "pt-24 sm:pt-40 lg:pt-64";

// Same rhythm as `gap`, applied as top padding instead of top margin — for a
// block that needs its own entry space as padding (no margin at all on the
// block itself).
export const gapTop = "pt-12 sm:pt-20 lg:pt-32";

// Standard `<FadeIn delayMs>` stagger used throughout every case-study page:
// each block's reveal starts a beat after the one before it becomes visible,
// instead of everything popping in at once.
export const caseStudyRevealDelay = 300;

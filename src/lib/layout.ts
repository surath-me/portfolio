// Matches the page container (mx-auto max-w-[1420px] px-6 sm:px-8): the same
// left/right gap the rest of the page uses. Any full-bleed horizontally
// scrolling row should use this so its first/last card lines up with the
// section headings above it, instead of a fixed small padding.
// Defined as real CSS in globals.css (see .hz-scroll-inset) — a Tailwind
// arbitrary variant + nested-calc arbitrary value combination silently
// failed to generate any rule at all.
export const containerInset = "hz-scroll-inset";

// Two-tier vertical rhythm shared by every page. `gap` is for closely related
// content (an image following its own heading/caption, a nav strip directly
// under the heading that introduces it) — 128px on desktop, 64px on mobile.
// `sectionGap` is for the transition into a new named section (the block
// holding a major "<h2>" heading like "Problem Definition" or "The Process")
// — double that, 256px on desktop / 128px on mobile — so major breaks read
// clearly distinct from the tighter groupings within a section. Replaces the
// old per-page gap50/100/150/.../300 scales, which had drifted to five-plus
// different values across the three case-study pages.
export const gap = "mt-16 md:mt-32";
export const sectionGap = "mt-32 md:mt-64";

// Same rhythm as `gap`, applied as a <section>'s own top+bottom padding.
export const sectionPadding = "py-16 md:py-32";

// Extra breathing room specifically after "Problem Definition" on every
// case-study page: it's a short, self-contained statement rather than a full
// block of imagery, so it gets its own 128px/64px bottom padding on top of
// the next block's usual `gap`, instead of sitting flush against whatever
// follows it.
export const gapBottom = "pb-16 md:pb-32";

// Same 256px/128px rhythm as `sectionGap`, applied as top padding instead of
// top margin — for a pinned/sticky section (e.g. HorizontalScrollCards) where
// the entry gap needs to live *inside* the sticky box as padding, not as
// margin on the box itself.
export const sectionGapTop = "pt-32 md:pt-64";

// Same 128px/64px rhythm as `gap`, applied as top padding instead of top
// margin — for a block that needs its own entry space as padding (no margin
// at all on the block itself).
export const gapTop = "pt-16 md:pt-32";

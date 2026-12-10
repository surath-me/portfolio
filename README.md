# Portfolio

Surath Chandra's personal portfolio site — a homepage plus individual case-study pages for each project, translated pixel-by-pixel from a Figma file into a Next.js site. Built with Claude Code, moving to Cursor AI from here.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS v3**
- **Framer Motion** — the scroll-jacking carousel on the Rumble page, and syncing Lenis to the frame scheduler
- **Lenis** — site-wide smooth scrolling (see `SmoothScroll.tsx`)
- No CMS, no database — everything is static JSX + images in `public/`
- Deploys to **Vercel** (auto-deploy on push to `main`)

## Project structure

```
src/
  app/
    layout.tsx              # root layout — fonts, <Navbar />, global fade-in on load
    page.tsx                # homepage — composes the sections below
    globals.css             # Tailwind base + a couple of hand-written utility classes
    projects/
      tvs-racing/page.tsx    # case study — single-file page, ~500 lines
      royal-enfield/page.tsx # case study — single-file page
      rumble/page.tsx        # case study — single-file page (uses HorizontalScrollCards)
  components/
    Navbar.tsx
    SmoothScroll.tsx           # mounts Lenis site-wide (see "Smooth scrolling" below)
    sections/                # homepage sections, composed in app/page.tsx
      Hero.tsx
      Projects.tsx           # "My Projects." — grid of ProjectCard linking to case studies
      Expertise.tsx          # "A generalist focused on Product building." — hoverable card row
      Story.tsx              # "My Story." bio
      Contact.tsx            # "Thank you" footer (Resume / Behance links)
    ui/                       # reusable pieces, shared across the homepage and case studies
      FadeIn.tsx
      FitText.tsx             # continuously-solved responsive font size (see Hero.tsx)
      HorizontalCardNav.tsx   # exports HorizontalCardNav + HorizontalCardRowsNav
      HorizontalScrollCards.tsx
      ProjectCard.tsx
      RevealFooter.tsx
  lib/
    fonts.ts                  # helveticaNeue style object
    gradients.ts               # shared gradient-text classes (brand + case-study accent)
    layout.ts                 # shared container + 3-tier spacing scale (see below)
    useIsDesktop.ts             # matches the `lg:` breakpoint, for JS that needs to branch on it
public/
  images/
    projects/                 # homepage project-card covers + logos
    tvs-racing/ royal-enfield/ rumble/   # one folder per case study, flat file list
```

There is **no shared page-level layout component** for case studies — each of the three project pages is a single self-contained file with its own JSX and content order. That said, all the *cross-cutting* stuff — container width/gutters, the vertical spacing scale, gradient-text classes, the `<FadeIn>` reveal delay — is centralized in `@/lib/layout` and `@/lib/gradients` and imported by all three pages plus the homepage sections. Keep it that way: if you need a spacing or gradient value, check those two files for an existing constant before adding a new local one, and add a new shared constant there (with a comment explaining when to use it) rather than a page-local one if more than one page will need it.

## Design conventions

These conventions were established while translating the Figma file and are used consistently — match them when adding new sections.

- **Responsive tiers**: the whole site uses the same three breakpoints for spacing — mobile (base, `<640px`), tablet (`sm:`, `≥640px`), desktop (`lg:`, `≥1024px`). Anything meant to differ "for mobile vs. desktop" should almost always get a distinct tablet value too, not just jump straight from the mobile value to the desktop value at `sm:`. `useIsDesktop()` (`@/lib/useIsDesktop`) exposes this same `lg:` cutoff to JS, for logic (not just CSS) that needs to branch on it — e.g. card-nav buttons jumping straight to the end only above `lg:`, stepping one at a time below it.
- **Page gutter**: `container` from `@/lib/layout` — `"mx-auto w-full max-w-[1420px] px-4 sm:px-6 lg:px-8"`. Every non-full-bleed block on every page imports this (Contact is the one exception, with its own wider two-column layout). Content caps at 1420px, with 16px padding on mobile, 24px on tablet, 32px on desktop.
- **Full-bleed rows** (horizontally scrolling card rows, edge-to-edge banners) don't use `container` — they use `containerInset` (from `@/lib/layout`, backed by `.hz-scroll-inset` in `globals.css`) instead, which applies the *same* 1420px-centered padding but as a real CSS class rather than a Tailwind utility, at the same three tiers. This exists because a Tailwind arbitrary-variant + nested-`calc()` combination silently produced zero generated CSS — see the comment in `globals.css` if you hit similar arbitrary-value weirdness.
- **Vertical spacing scale**: shared constants from `@/lib/layout`, all following the same three-tier rhythm (mobile / tablet / desktop):
  - `gap` (48/80/128px) — closely related content, e.g. an image following its own heading.
  - `sectionGap` (96/160/256px) — the transition into a new named section (a major `<h2>` block).
  - `sectionPadding` (48/80/128px) — the same rhythm as `gap`, applied as a `<section>`'s own top+bottom padding.
  - `gapBottom` / `gapTop` / `sectionGapTop` — top/bottom-only variants of the above two scales, for when the space needs to live inside an element as padding rather than as a margin on it (e.g. a sticky/pinned box). Pick whichever of these already matches what you need before adding a new one-off value.
- **Heading gradients**: `@/lib/gradients` exports three shared classes — `caseStudyGradient` (blue→pink, every case-study section heading), `brandGradient` (3-stop teal→yellow-green→green, the highest-impact accents: hero name, "My Projects.", "Other Projects."), and `brandGradientSubtle` (2-stop teal→green, for body-adjacent sub-headings like "Story."). Import one of these rather than inlining the gradient stops again — a past drift where one page's "Other Projects." was missing the middle stop is exactly the bug this is meant to prevent.
- **Font**: `helveticaNeue` from `@/lib/fonts`, applied via the `style` prop (`style={helveticaNeue}`), not a Tailwind font-family class — the project doesn't have a custom font loaded, it just sets `font-family: "Helvetica Neue", Arial, sans-serif` inline.
- **Scroll-reveal**: `<FadeIn>` (from `@/components/ui/FadeIn`) wraps almost every content block — an IntersectionObserver-based fade+slide-up. Takes an optional `delayMs` — case-study pages stagger a heading vs. the paragraph beneath it using the shared `caseStudyRevealDelay` constant (`@/lib/layout`), aliased locally to `REVEAL_DELAY`. **Don't** wrap horizontally-scrolling card rows in `FadeIn` — the transform it applies breaks `position: sticky` inside the row.
- **Smooth scrolling**: `<SmoothScroll />` (mounted once in `app/layout.tsx`) wraps the whole site in Lenis, synced to Framer Motion's frame scheduler so scroll-driven animations (e.g. `HorizontalScrollCards`) don't drift a frame behind the smoothed scroll position. Respects `prefers-reduced-motion` (no-ops entirely). Uses `easeOutExpo` — deliberately starts responding instantly with no ramp-up, then decelerates — don't reintroduce an ease-in curve here, it was explicitly rejected for feeling too slow to start.

## Reusable components

- **`HorizontalCardNav`** (`ui/HorizontalCardNav.tsx`) — a horizontally-scrollable row of cards with left/right nav buttons (bottom-right aligned). Default behavior steps one card at a time, centering middle cards and flushing the first/last card with the row's edge. Pass `jumpToEnds` to make the buttons jump straight to the first/last card instead of stepping — **desktop only** (gated on `useIsDesktop()`): below `lg:` the viewport can only show one or two cards at once, so jumping to the end would skip everything in between, and it always steps one at a time regardless of the prop. Used for: User Personas, IA diagrams, and the Expertise card row.
- **`HorizontalCardRowsNav`** (same file) — the multi-row variant: several stacked rows share one scroll index, each row computing its own scroll target independently (so a row with a different content width, e.g. a staggered lead-in, still lands flush with the others at the first/last stop). Same desktop-only jump-to-end behavior as `HorizontalCardNav`. Used for: Heuristic Evaluation cards.
- **`HorizontalScrollCards`** — a *different* carousel pattern: scroll-jacking via Framer Motion (`useScroll`/`useTransform`), pinned with `position: sticky` while the user scrolls vertically, translating the row horizontally. Only used on the Rumble page (Opportunities discovered). Falls back to a plain scrollable row if `prefers-reduced-motion` is set. Takes an optional `header` rendered inside the same sticky box above the row, so the heading stays pinned together with the cards instead of scrolling away before they arrive.
- **`FitText`** (`ui/FitText.tsx`) — renders single-line text whose font-size is continuously solved for (not breakpoint-based) so it always fills the available width up to a `maxFontSizePx` cap. Used for the homepage hero headline. The inner element needs `w-max` (not just `whitespace-nowrap`) or `scrollWidth` freezes at the first size that fits and never re-measures on a later resize.
- **`ProjectCard`** — the homepage project grid card (cover image + logo, optional overlay, optional `href`). Reused as-is for the "Other Projects" cross-links at the bottom of each case-study page.
- **`RevealFooter`** — wraps the homepage's main content + the `Contact` footer. The footer sits `position: sticky; bottom-0` at a lower z-index and simply follows the content normally in flow (**no negative margins** — an earlier version tried the negative-margin-overlap trick and it doesn't work, because the content wrapper's own opaque background paints its full natural height regardless of margin, permanently hiding whatever sits behind it in the overlap zone). The sticky-follow approach makes the footer "catch" at the bottom of the viewport as content scrolls past, which reads as "reveal from behind."
- **`SmoothScroll`** (`components/SmoothScroll.tsx`) — mounts Lenis once at the root layout. See "Smooth scrolling" above.

## Image asset conventions

Almost every image on this site was sourced from Figma via the Figma Dev Mode MCP server (`get_screenshot` / `get_design_context` tools), not hand-coded from Figma's CSS export. Dense, highly-detailed sections (persona cards, heuristic-evaluation cards, IA diagrams, the color-palette/typography specimens, multi-layer composite banners) are **flattened into a single exported image** rather than reconstructed with absolute-positioned divs — this was a deliberate fallback after several attempts to hand-code equivalent layouts didn't match pixel-for-pixel. Simpler sections (headings, paragraphs, single banners with real object-cover images) are still real text/JSX.

- **Do not convert PNG to JPG** (or any format) unless explicitly asked — the user considers PNG higher quality and has corrected this before. When downsizing/cropping is genuinely needed, use `sips` (macOS built-in; no ImageMagick/ffmpeg in this environment) and only change format if asked.
- **Never `rm` a source file a user just supplied** as part of a "convert" step until the replacement is confirmed good — a past mistake permanently deleted user-supplied originals this way (shell `rm` doesn't go through Trash).
- Prefer **native/retina resolution** for images displayed at their full size — several images in this project are 2x (e.g. a 1420px display width backed by a 2840px source), matching how they were exported from Figma.
- `sips -Z` (resize-by-larger-dimension) will crush the width of a narrow/portrait image — don't use it for anything but genuinely large full-bleed banners.
- Images are wrapped in `next/image` (`fill` + a `relative aspect-[W/H]` parent) almost everywhere, with `sizes` set to match the actual rendered cap (e.g. `"(min-width: 1420px) 1420px, 100vw"` for a 1420px-capped image).

## Known quirks / gotchas

- **Stale `.next` build cache**: this project has repeatedly hit `MODULE_NOT_FOUND: Cannot find module './XXX.js'` errors after edits. Fix is always `rm -rf .next` before rebuilding.
- **Don't run `npm run build` while a dev server (`npm run dev` / the Browser-pane preview) is running** against the same `.next` directory — the two processes fight over the build output and `next build` fails with the same `MODULE_NOT_FOUND` symptom. Stop the dev server first.
- **Tailwind's named size utilities bundle their own `line-height`** (e.g. `text-5xl` ships `line-height: 1`), which will silently override an explicit `leading-[…]` class once that breakpoint's media query wins the cascade — this isn't a hover-state or JS bug, it just looks like one. Fix is to repeat the `leading-[…]` override at every breakpoint where a named `text-*` size is also applied (`sm:leading-[1.2] md:leading-[1.2]`, etc.).
- **`background-clip: text` gradient headings can clip descenders** (the tail of a "g", "y", etc.) if `line-height` is too tight. Give the specific line/span its own slightly looser `leading-[…]` rather than adding `padding-bottom` to a parent (padding on an ancestor doesn't reach a child's own line-box).
- Tailwind's `content` glob in `tailwind.config.ts` is intentionally broad (`"./src/**/*.{js,ts,jsx,tsx,mdx}"`) — it used to be scoped to just `pages`/`components`/`app`, which silently purged any class name only referenced from `src/lib/*.ts`, including hand-written custom classes inside `@layer utilities` in `globals.css`. If a custom utility class ever "does nothing," check this first.
- **Page-wide horizontal overflow ("grey strip on the right") below a specific viewport width** has come from several distinct causes on this site, all worth checking if it recurs: (1) a single long word in a `text-6xl font-bold` heading with no `break-words`; (2) that heading's `FadeIn` wrapper sitting inside a `flex flex-col items-center` container without `w-full` — a shrink-wrapped flex item gives `break-words` no defined width to wrap against in the first place; (3) a fixed-px value (e.g. a 300px stagger lead-in) applied unconditionally instead of gated behind the breakpoint it actually needs to be safe at. Reproduce by checking `document.documentElement.scrollWidth` vs. `clientWidth` across a sweep of widths, not just one or two spot checks.
- **A non-overflowing block-level element reports `scrollWidth === clientWidth`**, not its content's true intrinsic width — this silently breaks any "measure natural content width" logic (e.g. `FitText`) the moment the content first shrinks to fit. Give the measured element `w-max` (or otherwise keep it sized to its own content) so `scrollWidth` stays meaningful even once it stops overflowing.

## Development

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

```bash
npm run build   # production build — run this (with dev server stopped) to verify before committing
npx tsc --noEmit   # type-check only, faster than a full build
```

## Deploying to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Vercel auto-detects Next.js — no config needed. Click Deploy.
4. Every push to `main` auto-deploys; PRs get preview URLs.

Free tier covers personal portfolio traffic with no cost.

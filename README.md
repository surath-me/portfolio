# Portfolio

Surath Chandra's personal portfolio site — a homepage plus individual case-study pages for each project, translated pixel-by-pixel from a Figma file into a Next.js site. Built with Claude Code, moving to Cursor AI from here.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS v3**
- **Framer Motion** — only used for the scroll-jacking carousel on the Rumble page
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
    sections/                # homepage sections, composed in app/page.tsx
      Hero.tsx
      Projects.tsx           # "My Projects." — grid of ProjectCard linking to case studies
      Expertise.tsx          # "A generalist focused on Product design." — hoverable card row
      Story.tsx              # "My Story." bio
      Contact.tsx            # "Thank you" footer (Resume / Behance links)
    ui/                       # reusable pieces, shared across the homepage and case studies
      FadeIn.tsx
      HorizontalCardNav.tsx   # exports HorizontalCardNav + HorizontalCardRowsNav
      HorizontalScrollCards.tsx
      ProjectCard.tsx
      RevealFooter.tsx
  lib/
    fonts.ts                  # helveticaNeue style object
    layout.ts                 # containerInset constant (see globals.css)
public/
  images/
    projects/                 # homepage project-card covers + logos
    tvs-racing/ royal-enfield/ rumble/   # one folder per case study, flat file list
```

There is **no shared page-level layout component** for case studies — each of the three project pages is a single self-contained file with its own local constants (`container`, `gap100`/`gap150`/etc., `gradientHeading`). This was a deliberate choice to keep each page easy to hand-edit section by section while translating Figma; it does mean some duplication across the three files (each redefines its own spacing scale, sometimes with slightly different exact values matched to that page's own Figma frame).

## Design conventions

These conventions were established while translating the Figma file and are used consistently — match them when adding new sections.

- **Page gutter**: `const container = "mx-auto w-full max-w-[1420px] px-6 sm:px-8"`. Every non-full-bleed block on every page uses this exact string (or an identically-defined local copy). Content caps at 1420px, with 24px padding on mobile and 32px padding at `sm:` and up.
- **Full-bleed rows** (horizontally scrolling card rows, edge-to-edge banners) don't use `container` — they use `containerInset` (from `@/lib/layout`, backed by `.hz-scroll-inset` in `globals.css`) instead, which applies the *same* 1420px-centered padding but as a real CSS class rather than a Tailwind utility. This exists because a Tailwind arbitrary-variant + nested-`calc()` combination silently produced zero generated CSS — see the comment in `globals.css` if you hit similar arbitrary-value weirdness.
- **Vertical spacing scale**: each page defines its own `gap50`/`gap100`/`gap150`/.../`gap300`/`gap400` constants, e.g. `const gap100 = "mt-16 md:mt-[100px]"` — a mobile-scaled-down value that jumps to an exact Figma `VerticalSpacing` px value at `md:`. When translating a new Figma section, match its `VerticalSpacing` token to the nearest existing gap constant rather than inventing a new one.
- **Heading gradient**: `const gradientHeading = "bg-gradient-to-r from-[#8bddfe] to-[#edc1b8] bg-clip-text text-transparent"` (case-study pages) or the teal→green `from-[#56b4d3] ... to-[#348f50]` variant (homepage). Applied to `<h2>` text via `bg-clip-text text-transparent`.
- **Font**: `helveticaNeue` from `@/lib/fonts`, applied via the `style` prop (`style={helveticaNeue}`), not a Tailwind font-family class — the project doesn't have a custom font loaded, it just sets `font-family: "Helvetica Neue", Arial, sans-serif` inline.
- **Scroll-reveal**: `<FadeIn>` (from `@/components/ui/FadeIn`) wraps almost every content block — an IntersectionObserver-based fade+slide-up. Takes an optional `delayMs` (a `REVEAL_DELAY = 300` constant is typically defined per-page and used to stagger a heading vs. the paragraph beneath it). **Don't** wrap horizontally-scrolling card rows in `FadeIn` — the transform it applies breaks `position: sticky` inside the row.

## Reusable components

- **`HorizontalCardNav`** (`ui/HorizontalCardNav.tsx`) — a horizontally-scrollable row of cards with left/right nav buttons (bottom-right aligned). Default behavior steps one card at a time, centering middle cards and flushing the first/last card with the row's edge. Pass `jumpToEnds` to make the buttons jump straight to the first/last card instead of stepping. Used for: User Personas, IA diagrams, and the Expertise card row.
- **`HorizontalCardRowsNav`** (same file) — the multi-row variant: several stacked rows share one scroll index, each row computing its own scroll target independently (so a row with a different content width, e.g. a staggered lead-in, still lands flush with the others at the first/last stop). Used for: Heuristic Evaluation cards.
- **`HorizontalScrollCards`** — a *different* carousel pattern: scroll-jacking via Framer Motion (`useScroll`/`useTransform`), pinned with `position: sticky` while the user scrolls vertically, translating the row horizontally. Only used on the Rumble page. Falls back to a plain scrollable row if `prefers-reduced-motion` is set.
- **`ProjectCard`** — the homepage project grid card (cover image + logo, optional overlay, optional `href`). Reused as-is for the "Other Projects" cross-links at the bottom of each case-study page.
- **`RevealFooter`** — wraps the homepage's main content + the `Contact` footer. The footer sits `position: sticky; bottom-0` at a lower z-index and simply follows the content normally in flow (**no negative margins** — an earlier version tried the negative-margin-overlap trick and it doesn't work, because the content wrapper's own opaque background paints its full natural height regardless of margin, permanently hiding whatever sits behind it in the overlap zone). The sticky-follow approach makes the footer "catch" at the bottom of the viewport as content scrolls past, which reads as "reveal from behind."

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

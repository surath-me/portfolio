import type { Metadata } from "next";
import Image from "next/image";

import { CountUp } from "@/components/ui/CountUp";
import { FadeIn } from "@/components/ui/FadeIn";
import { HorizontalScrollCards } from "@/components/ui/HorizontalScrollCards";
import { Parallax } from "@/components/ui/Parallax";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ZoomInStagger } from "@/components/ui/ZoomInStagger";
import { helveticaNeue } from "@/lib/fonts";
import { brandGradient, caseStudyGradient as gradientHeading } from "@/lib/gradients";
import {
  caseStudyRevealDelay,
  container,
  gap,
  gapBottom,
  sectionGap,
  sectionPadding,
} from "@/lib/layout";

export const metadata: Metadata = {
  title: "Scroll Sites — Surath Chandra",
  description: "Case study: rebuilding K15t's Scroll Sites design system and product experience.",
};

const REVEAL_DELAY = caseStudyRevealDelay;

// Data for "The Process" section (numbered steps list).
const processSteps = [
  "Proposal & Alignment",
  "Fat Marker Sketches",
  "UX Concepts",
  "UI Design & Components",
  "Feedback & Iteration",
  "Implementation & Real Feedback",
  "Revamp",
];

// Data for "Opportunities discovered" (HorizontalScrollCards row).
const opportunities = [
  {
    number: "01",
    title: "A design system built to last",
    body: "The inherited system leaned on an aging Figma plugin and outdated components. We saw a chance to move to native Figma variables and Auto Layout, cutting plugin dependency and speeding up both design and development.",
  },
  {
    number: "02",
    title: "Onboarding that doesn't leave people guessing",
    body: "New users landed with little guidance on where to start. A clearer first-run experience and better empty states gave people a straightforward path to setting up their first site.",
  },
  {
    number: "03",
    title: "Navigation that matches a growing product",
    body: "Viewport's structure had grown organically and no longer matched how the product actually worked. A cleaner information architecture meant less friction for users managing sites, pages, and settings.",
  },
  {
    number: "04",
    title: "Custom theming, opened up to developers",
    body: "Viewport offered a fixed set of themes. Scroll Sites needed to support custom theme development, turning a closed feature into an extensible one external developers could build on.",
  },
  {
    number: "05",
    title: "Publishing that matches real workflows",
    body: "Manual updates meant an extra step outside teams' existing Confluence approval processes. Introducing live updates let content sync automatically once approved, alongside the manual option for teams who wanted it.",
  },
  {
    number: "06",
    title: "A foundation ready for AI",
    body: "Viewport's architecture couldn't support what was coming next. Scroll Sites was built with a foundation flexible enough to bring AI-driven features into the product down the line.",
  },
];

// Data for "Design system rebuild" (ZoomInStagger scatter tiles).
// Percentages below are computed directly from the Figma frame's absolute layout
// (a 1414×1241 scatter box) — left/top/width/height in px divided by 1414/1241 — so
// the exact scattered, overlapping placement (including tiles that intentionally
// bleed past the box edge) is preserved instead of being reflowed into a grid.
const designSystemTiles = [
  {
    key: "scroll-family",
    src: "/images/scroll-sites/tile-scroll-family.png",
    alt: "Alignment with the Scroll family",
    leftPct: 31.19,
    topPct: 0.02,
    widthPct: 38.83,
    heightPct: 16.52,
  },
  {
    key: "token-system",
    src: "/images/scroll-sites/tile-token-system.png",
    alt: "Token system",
    leftPct: 1.27,
    topPct: 6.23,
    widthPct: 28.71,
    heightPct: 35.21,
  },
  {
    key: "new-palette",
    src: "/images/scroll-sites/tile-new-palette.png",
    alt: "New palette",
    leftPct: -3.18,
    topPct: 54.96,
    widthPct: 32.67,
    heightPct: 35.21,
  },
  {
    key: "light-dark",
    src: "/images/scroll-sites/tile-light-dark.png",
    alt: "Light and dark mode",
    leftPct: -7.14,
    topPct: 42.95,
    widthPct: 37.13,
    heightPct: 9.75,
  },
  {
    key: "custom-icons",
    src: "/images/scroll-sites/tile-custom-icons.png",
    alt: "Custom icons & Illustrations",
    leftPct: 31.4,
    topPct: 18.24,
    widthPct: 38.83,
    heightPct: 48.51,
  },
  {
    key: "elements-blocks",
    src: "/images/scroll-sites/tile-elements-blocks.png",
    alt: "Elements, Blocks, and Component definitions",
    leftPct: 71.71,
    topPct: 29.27,
    widthPct: 40.53,
    heightPct: 29.01,
  },
  {
    key: "figma-variables",
    src: "/images/scroll-sites/tile-figma-variables.png",
    alt: "Figma Variables",
    leftPct: 71.71,
    topPct: 5.83,
    widthPct: 33.31,
    heightPct: 21.35,
  },
  {
    key: "redesigned-components",
    src: "/images/scroll-sites/tile-redesigned-components.png",
    alt: "Redesigned Components",
    leftPct: 31.4,
    topPct: 69.2,
    widthPct: 40.31,
    heightPct: 31.59,
  },
  {
    key: "auto-layout",
    src: "/images/scroll-sites/tile-auto-layout.png",
    alt: "Auto layout responsive",
    leftPct: 73.62,
    topPct: 60.11,
    widthPct: 33.95,
    heightPct: 27.8,
  },
];

// Used in the Hero (Role / Responsibilities / Platform / Website meta rows).
function MetaItem({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 text-xl not-italic" style={helveticaNeue}>
      <p className="font-medium text-[#86868b]">{label}</p>
      <div className="text-white">{children}</div>
    </div>
  );
}

// Card used in "Opportunities discovered" (HorizontalScrollCards row).
function OpportunityCard({
  number,
  title,
  body,
}: {
  number: string;
  title: string;
  body: string;
}) {
  return (
    <div
      className="flex aspect-square w-[85vw] max-w-[600px] shrink-0 flex-col justify-between gap-12 bg-[#161616] p-8 sm:w-[60vw] sm:p-10 md:w-[500px] md:p-12 lg:w-[600px]"
      style={helveticaNeue}
    >
      <p className="text-4xl text-[#86868b] sm:text-5xl md:text-6xl">{number}</p>
      <div className="flex flex-col gap-6">
        <p className="text-2xl font-bold text-white sm:text-3xl">{title}</p>
        <p className="text-lg text-[#86868b] sm:text-xl">{body}</p>
      </div>
    </div>
  );
}

// Data for "Outcomes" (the 5-card stat bento grid, each number using CountUp).
const outcomes = [
  {
    value: 25,
    suffix: "%",
    body: "Growth in evaluation-to-subscription conversion after the relaunch",
  },
  {
    value: 5,
    suffix: "%",
    label: "lower",
    body: "Support tickets compared to Viewport, once the dust settled",
  },
  {
    value: 60,
    suffix: "%",
    body: "Of sites use live updates rather than manual publishing",
  },
  {
    value: 30,
    suffix: "%",
    body: "Of flagged issues get self-resolved through the site issue report, no ticket needed",
  },
  {
    value: 25,
    suffix: "%",
    body: "Faster completion of key tasks after the redesign",
  },
];

// Card used in "Outcomes".
function OutcomeCard({
  value,
  suffix,
  label,
  body,
}: {
  value: number;
  suffix: string;
  label?: string;
  body: string;
}) {
  return (
    <div className="flex flex-1 flex-col gap-8 bg-[#161616] p-8 sm:p-12" style={helveticaNeue}>
      <p className="text-5xl font-bold leading-none sm:text-6xl">
        <CountUp to={value} suffix={suffix} className="text-[#2eb785]" />
        {label && <span className="text-white"> {label}</span>}
      </p>
      <p className="text-lg text-[#86868b] sm:text-xl">{body}</p>
    </div>
  );
}

export default function ScrollSitesPage() {
  return (
    <main className={`bg-black ${sectionPadding}`}>
      {/* ── HERO — logo + "Scroll Sites" wordmark ──────────────────────────── */}
      <div className={container}>
        <FadeIn className="flex items-center gap-[18px]">
          <Image
            src="/images/scroll-sites/logo.png"
            alt="Scroll Sites"
            width={144}
            height={144}
            className="size-12 sm:size-16"
            priority
          />
          <p className="text-4xl text-white sm:text-6xl" style={helveticaNeue}>
            <span className="font-normal">Scroll</span>{" "}
            <span className="font-semibold">Sites</span>
          </p>
        </FadeIn>
      </div>

      {/* ── HERO — meta rows (Role / Responsibilities / Platform / Website) + intro ── */}
      <div className={`${container} ${gap} flex flex-col gap-12 md:flex-row md:justify-between`}>
        <FadeIn delayMs={REVEAL_DELAY} className="flex flex-col gap-8 md:w-[500px]">
          <MetaItem label="Role">Product Designer</MetaItem>
          <MetaItem label="Responsibilities">UX Design | UI Design | Design Systems</MetaItem>
          <MetaItem label="Platform">
            <Image
              src="/images/scroll-sites/platform-icon.svg"
              alt="Mobile & web"
              width={128}
              height={48}
              className="h-12 w-auto"
            />
          </MetaItem>
          <MetaItem label="Website/App">
            <a
              href="https://www.k15t.com/products/scroll-sites-for-confluence"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-from-font underline-offset-2"
            >
              Link
            </a>
          </MetaItem>
        </FadeIn>

        <FadeIn
          delayMs={REVEAL_DELAY}
          className="text-xl leading-normal text-white md:max-w-[820px]"
          style={helveticaNeue}
        >
          <p>
            Scroll Sites is K15t&rsquo;s site-publishing platform, turning documentation and
            content from Confluence into live, customer-facing websites — the backbone
            behind countless companies&rsquo; public help centers and knowledge bases.
          </p>
          <p className="mt-6">
            I joined the redesign as it moved from Scroll Viewport to Scroll Sites,
            stepping in to rebuild the design system and reshape the product experience
            end to end.
          </p>
        </FadeIn>
      </div>

      {/* ── CONFLUENCE → SCROLL SITES BANNER — purple full-width band, image capped at 1400px ── */}
      <FadeIn delayMs={REVEAL_DELAY} className={`${gap} w-full bg-[#c299eb]`}>
        <div className="relative mx-auto aspect-[1400/685] w-full max-w-[1400px]">
          <Image
            src="/images/scroll-sites/confluence-to-sites.png"
            alt="Confluence content transforming into a Scroll Sites customer-facing website"
            fill
            sizes="(min-width: 1400px) 1400px, 100vw"
            className="object-cover"
          />
        </div>
      </FadeIn>

      {/* ── PROBLEM DEFINITION ──────────────────────────────────────────────── */}
      <div className={`${container} ${sectionGap} ${gapBottom} flex flex-col gap-8`}>
        <FadeIn>
          <h2
            className={`break-words text-6xl font-bold leading-none sm:text-7xl md:text-8xl ${gradientHeading}`}
            style={helveticaNeue}
          >
            Problem Definition
          </h2>
        </FadeIn>
        <FadeIn
          delayMs={REVEAL_DELAY}
          className="text-xl leading-normal text-white md:max-w-[961px]"
          style={helveticaNeue}
        >
          <p>
            Viewport had done its job for years, but it had reached the edge of what it
            could become. Customers kept asking for more than the platform could give
            them, and the team could see where the ceiling was: a rigid theming system
            with no room for custom development, and an architecture with no path toward
            the AI features everyone knew were coming next. The decision was made to
            rebuild, not patch, and to use that rebuild to make the product genuinely
            more intuitive along the way.
          </p>
        </FadeIn>
      </div>

      {/* ── CUSTOM DOMAIN / THEMING BANNER — light-blue band, whole container (not just
          the image) capped at 1400px ── */}
      <FadeIn delayMs={REVEAL_DELAY} className={`${gap} mx-auto w-full max-w-[1400px] bg-[#92d9ff]`}>
        <div className="relative aspect-[1400/685] w-full">
          <Image
            src="/images/scroll-sites/custom-domain-theming.png"
            alt="Scroll Sites custom domain settings alongside theme customization panels"
            fill
            sizes="(min-width: 1400px) 1400px, 100vw"
            className="object-cover"
          />
        </div>
      </FadeIn>

      {/* ── THE PROCESS — heading+intro (left) / numbered steps list (right) ── */}
      <div className={`${container} ${sectionGap} flex flex-col gap-12 md:flex-row md:justify-between`}>
        <FadeIn className="flex flex-col gap-8 md:w-[643px]">
          <h2
            className={`break-words text-6xl font-bold leading-none sm:text-7xl md:text-8xl ${gradientHeading}`}
            style={helveticaNeue}
          >
            The Process
          </h2>
          <div className="text-xl leading-normal text-white" style={helveticaNeue}>
            <p>
              Every project at K15t starts the same way, with a proposal. Ours went up
              on Confluence, was reviewed by stakeholders and advisors, and only then did
              design work begin.
            </p>
            <p className="mt-6">
              From there, the shape of the work followed a pattern I&rsquo;ve come to
              trust.
            </p>
          </div>
        </FadeIn>

        <FadeIn delayMs={REVEAL_DELAY} className="flex flex-col gap-8 text-white md:w-[543px]">
          {processSteps.map((step, i) => (
            <div key={step} className="flex items-baseline gap-4" style={helveticaNeue}>
              <p className="w-12 shrink-0 text-3xl font-bold sm:text-4xl">
                {String(i + 1).padStart(2, "0")}.
              </p>
              <p className="text-xl">{step}</p>
            </div>
          ))}
        </FadeIn>
      </div>

      {/* ── MY ROLE — right-aligned block (ml-auto), text left-aligned inside it ── */}
      <div className={`${container} ${sectionGap} mb-32`}>
        <FadeIn className="ml-auto flex flex-col gap-8 text-left md:w-[643px]">
          <h2
            className={`break-words text-6xl font-bold leading-none sm:text-7xl md:text-8xl ${gradientHeading}`}
            style={helveticaNeue}
          >
            My role
          </h2>
          <p className="text-xl leading-normal text-white" style={helveticaNeue}>
            I stepped into the project when our initial Product designer, who had set
            the original direction, moved into product management. A freelancer had
            already taken a pass at the visual design, but it wasn&rsquo;t where the
            product needed to be. So I went back to the drawing board myself, rebuilt
            the visual direction, and rebuilt the system underneath it. From that point
            on, the UX and UI of Scroll Sites was mine to shape.
          </p>
        </FadeIn>
      </div>

      {/* ── OPPORTUNITIES DISCOVERED — scroll-jacked horizontal card row ─────── */}
      <HorizontalScrollCards
        topPaddingClassName="pt-32"
        header={
          <FadeIn className={container}>
            <h2
              className={`break-words text-6xl font-bold leading-none sm:text-7xl md:text-8xl ${gradientHeading}`}
              style={helveticaNeue}
            >
              Opportunities discovered
            </h2>
          </FadeIn>
        }
      >
        {opportunities.map((o) => (
          <OpportunityCard key={o.number} {...o} />
        ))}
      </HorizontalScrollCards>

      {/* ── DESIGN SYSTEM REBUILD — heading+intro, ZoomInStagger scatter tiles, closing paragraph ── */}
      <div className={`overflow-x-hidden bg-[#181818] ${sectionGap} ${sectionPadding}`}>
        <div className={`${container} flex flex-col gap-8`}>
          <FadeIn>
            <h2
              className="break-words text-5xl font-bold leading-none text-[#d9d9d9] sm:text-6xl md:text-7xl"
              style={helveticaNeue}
            >
              Design system rebuild
            </h2>
          </FadeIn>
          <FadeIn
            delayMs={REVEAL_DELAY}
            className="text-xl leading-normal text-white md:max-w-[1084px]"
            style={helveticaNeue}
          >
            <p>
              The system I inherited ran on Token Studio, a Figma plugin for managing
              design tokens. It worked, but it had aged badly. Every designer needed the
              plugin installed and synced just to open the file, and the components
              underneath hadn&rsquo;t kept pace with what Figma itself could now do.
            </p>
          </FadeIn>
        </div>

        {/* scatter tiles, scroll-triggered zoom-in stagger — see designSystemTiles above */}
        <ZoomInStagger
          tiles={designSystemTiles}
          boxAspect="1414/1241"
          className={`${gap} mx-auto max-w-[1414px]`}
          staggerMs={100}
        />

        {/* closing paragraph, right-aligned block */}
        <div className={`${container} ${gap} flex justify-end`}>
          <FadeIn
            delayMs={REVEAL_DELAY}
            className="text-xl leading-normal text-white md:max-w-[932px]"
            style={helveticaNeue}
          >
            <p>
              I migrated the entire token structure over to native Figma variables and
              rebuilt every component around Auto Layout, so things would resize and nest
              the way modern Figma expects. The real payoff showed up on the engineering
              side. Developers could read exact values straight from Dev Mode instead of
              asking me, and nobody needed a plugin just to inspect a color. Design and
              build both moved faster once that friction was gone.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* ── CREATE SITE FLOW — heading + intro ────────────────────────────────
          Followed by: Before/Fat-Marker-Sketches row → right-aligned paragraph →
          screenshots+illustration row → closing paragraph */}
      <div className={`${container} ${sectionGap} flex flex-col gap-8`}>
        <FadeIn>
          <h2
            className="break-words text-5xl font-bold leading-none text-[#d9d9d9] sm:text-6xl md:text-7xl"
            style={helveticaNeue}
          >
            Create site flow
          </h2>
        </FadeIn>
        <FadeIn
          delayMs={REVEAL_DELAY}
          className="text-xl leading-normal text-white md:max-w-[784px]"
          style={helveticaNeue}
        >
          <p>
            In Viewport, creating a site meant filling out one dense form. Name, URL, a
            single fixed theme, a language dropdown, all at once, before a user had any
            real context for what they were building.
          </p>
        </FadeIn>
      </div>

      {/* Create site flow — Before (left) / Fat Marker Sketches scatter (right) */}
      <div className={`${container} ${gap} flex flex-col gap-12 lg:flex-row`}>
        <FadeIn delayMs={REVEAL_DELAY} className="flex flex-1 flex-col gap-8">
          <p className="text-2xl font-bold uppercase text-white/60" style={helveticaNeue}>
            Before
          </p>
          <div className="relative aspect-[650/496] w-full">
            <Image
              src="/images/scroll-sites/create-flow-before.png"
              alt="Viewport's single dense create-site form"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </FadeIn>

        <FadeIn delayMs={REVEAL_DELAY} className="flex flex-1 flex-col gap-8">
          <p className="text-2xl font-bold uppercase text-white/60" style={helveticaNeue}>
            Fat Marker Sketches
          </p>
          <div className="relative aspect-[650/502] w-full overflow-hidden bg-[#b1ada7]">
            <div
              className="absolute"
              style={{ left: "4.62%", top: "51.73%", width: "48%", height: "42.83%" }}
            >
              <Image
                src="/images/scroll-sites/create-flow-sketch-1.png"
                alt="Sketch: sequential create-site steps"
                fill
                sizes="25vw"
                className="object-cover"
              />
            </div>
            <div
              className="absolute"
              style={{ left: "4.62%", top: "5.32%", width: "46.92%", height: "41.83%" }}
            >
              <Image
                src="/images/scroll-sites/create-flow-sketch-2.png"
                alt="Sketch: choose a theme first"
                fill
                sizes="25vw"
                className="object-cover"
              />
            </div>
            <div
              className="absolute"
              style={{ left: "42.31%", top: "32.02%", width: "52.62%", height: "47.01%" }}
            >
              <Image
                src="/images/scroll-sites/create-flow-sketch-3.png"
                alt="Sketch: add content last"
                fill
                sizes="25vw"
                className="object-cover"
              />
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Create site flow — right-aligned paragraph (ml-auto block, text-left inside) */}
      <div className={`${container} ${gap}`}>
        <FadeIn delayMs={REVEAL_DELAY} className="ml-auto flex flex-col md:w-[653px]">
          <p className="text-xl leading-normal text-white" style={helveticaNeue}>
            Early sketches broke that into a sequence instead. Choose a theme first, so
            there&rsquo;s already something real to build against. Set up the site&rsquo;s
            name and visibility next. Add your content last, once the site itself is ready
            to receive it.
          </p>
        </FadeIn>
      </div>

      {/* Create site flow — theme/details screenshots (left, stacked) + illustration (right) */}
      <div className={`${container} ${gap} flex flex-col gap-12 lg:flex-row lg:items-center`}>
        <FadeIn delayMs={REVEAL_DELAY} className="flex flex-col gap-8 lg:w-[374px] lg:shrink-0">
          <div className="relative aspect-[374/203] w-full">
            <Image
              src="/images/scroll-sites/create-flow-screenshot-1.png"
              alt="Choose your theme step"
              fill
              sizes="(min-width: 1024px) 30vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4096/2233] w-full">
            <Image
              src="/images/scroll-sites/create-flow-screenshot-2.png"
              alt="Site details step"
              fill
              sizes="(min-width: 1024px) 20vw, 100vw"
              className="object-cover"
            />
          </div>
        </FadeIn>

        <FadeIn delayMs={REVEAL_DELAY} className="relative aspect-[1092/557] w-full flex-1">
          <Image
            src="/images/scroll-sites/create-flow-illustration.png"
            alt="Theme picker alongside an illustrated confirmation screen"
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />
        </FadeIn>
      </div>

      {/* Create site flow — closing paragraph */}
      <div className={`${container} ${gap}`}>
        <FadeIn
          delayMs={REVEAL_DELAY}
          className="text-xl leading-normal text-white md:max-w-[630px]"
          style={helveticaNeue}
        >
          <p>
            What had been one overwhelming screen became three focused ones, and folding
            theme choice into the flow itself meant custom theming wasn&rsquo;t a buried
            settings option, it was there from the very first site anyone created.
          </p>
        </FadeIn>
      </div>

      {/* ── MY SITES — heading + intro ─────────────────────────────────────────
          Followed by: solo Before screenshot → paragraph → Fat Marker Sketches
          (2 clean side-by-side tiles, no overlap) → list/card view closing row */}
      <div className={`${container} ${sectionGap} flex flex-col gap-8`}>
        <FadeIn>
          <h2
            className="break-words text-5xl font-bold leading-none text-[#d9d9d9] sm:text-6xl md:text-7xl"
            style={helveticaNeue}
          >
            My sites
          </h2>
        </FadeIn>
        <FadeIn
          delayMs={REVEAL_DELAY}
          className="text-xl leading-normal text-white md:max-w-[784px]"
          style={helveticaNeue}
        >
          <p>
            Viewport&rsquo;s home screen was a plain table: site names, raw links, a live
            or offline flag. It told you almost nothing about what any given site actually
            looked like.
          </p>
        </FadeIn>
      </div>

      {/* My sites — solo Before screenshot */}
      <div className={`${container} ${gap} flex flex-col gap-8`}>
        <FadeIn delayMs={REVEAL_DELAY} className="flex flex-col gap-8 md:w-[650px]">
          <p className="text-2xl font-bold uppercase text-white/60" style={helveticaNeue}>
            Before
          </p>
          <div className="relative aspect-[800/581] w-full overflow-hidden">
            <Image
              src="/images/scroll-sites/my-sites-before.png"
              alt="Viewport's plain table of sites"
              fill
              sizes="(min-width: 768px) 650px, 100vw"
              className="object-cover"
            />
          </div>
        </FadeIn>
      </div>

      {/* My sites — paragraph */}
      <div className={`${container} ${gap}`}>
        <FadeIn
          delayMs={REVEAL_DELAY}
          className="text-xl leading-normal text-white md:max-w-[961px]"
          style={helveticaNeue}
        >
          <p>
            We sketched two directions early on, a dense list for quick scanning and a
            richer card view for browsing visually, and shipped both as a toggle. Every
            site now shows a live thumbnail, its visibility, its access level, and the
            theme it&rsquo;s running, all at a glance. A featured themes row sits right on
            the landing page too, turning what used to be a passive directory into
            somewhere people could actually start something new.
          </p>
        </FadeIn>
      </div>

      {/* My sites — Fat Marker Sketches (2 clean side-by-side tiles, not overlapping) */}
      <div className={`${container} ${gap} flex flex-col gap-8`}>
        <FadeIn delayMs={REVEAL_DELAY}>
          <p className="text-2xl font-bold uppercase text-white/60" style={helveticaNeue}>
            Fat Marker Sketches
          </p>
        </FadeIn>
        <FadeIn
          delayMs={REVEAL_DELAY}
          className="flex flex-col gap-3 bg-[#3b3b3b] p-3 sm:flex-row"
        >
          <div className="relative aspect-[704/506] w-full bg-[#b1ada7] p-6 sm:flex-1 sm:p-8">
            <Image
              src="/images/scroll-sites/my-sites-sketch-1.png"
              alt="Sketch: my sites card view"
              fill
              sizes="(min-width: 640px) 35vw, 100vw"
              className="object-contain"
            />
          </div>
          <div className="relative aspect-[704/506] w-full bg-[#b1ada7] p-6 sm:flex-1 sm:p-8">
            <Image
              src="/images/scroll-sites/my-sites-sketch-2.png"
              alt="Sketch: my sites table view"
              fill
              sizes="(min-width: 640px) 35vw, 100vw"
              className="object-contain"
            />
          </div>
        </FadeIn>
      </div>

      {/* My sites — closing list-view / card-view comparison row (deliberately wider than
          the standard 1420 container, matching Figma — but still capped so it doesn't
          stretch unbounded on very wide viewports) */}
      <div
        className={`${gap} mx-auto flex w-full max-w-[1920px] flex-col gap-4 px-4 sm:flex-row sm:gap-8 sm:px-6 lg:px-8`}
      >
        <FadeIn delayMs={REVEAL_DELAY} className="relative aspect-[1306/877] w-full flex-1">
          <Image
            src="/images/scroll-sites/my-sites-list-view.png"
            alt="My sites list view"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </FadeIn>
        <FadeIn delayMs={REVEAL_DELAY} className="relative aspect-[1400/876] w-full flex-1">
          <Image
            src="/images/scroll-sites/my-sites-card-view.png"
            alt="My sites card view"
            fill
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="object-cover"
          />
        </FadeIn>
      </div>

      {/* ── PUBLISHING EXPERIENCE — heading ────────────────────────────────────
          Followed by: site-updates screenshot + intro row → "Live updates"
          subheading+paragraph → screenshot with update-strategy modal overlaid →
          site issue report screenshot + subheading+paragraph */}
      <div className={`${container} ${sectionGap}`}>
        <FadeIn>
          <h2
            className="break-words text-5xl font-bold leading-none text-[#d9d9d9] sm:text-6xl md:text-7xl"
            style={helveticaNeue}
          >
            Publishing experience
          </h2>
        </FadeIn>
      </div>

      {/* Publishing experience — site-updates screenshot (left) + intro paragraph (right) */}
      <div className={`${container} ${gap} flex flex-col gap-12 lg:flex-row`}>
        <FadeIn delayMs={REVEAL_DELAY} className="relative aspect-[800/430] w-full lg:w-[800px] lg:shrink-0">
          <Image
            src="/images/scroll-sites/publishing-site-updates-small.png"
            alt="Site updates screen"
            fill
            sizes="(min-width: 1024px) 800px, 100vw"
            className="object-cover"
          />
        </FadeIn>
        <FadeIn
          delayMs={REVEAL_DELAY}
          className="flex-1 text-xl leading-normal text-white"
          style={helveticaNeue}
        >
          <p>
            Viewport&rsquo;s biggest daily frustration wasn&rsquo;t a missing feature, it
            was an extra step. Every change made in Confluence needed someone to go back
            into the site UI and manually push it live.
          </p>
          <p className="mt-6">
            For teams who already had an editing and approval process running inside
            Confluence, that meant finishing their real work and then remembering a
            second, disconnected task just to make it visible.
          </p>
        </FadeIn>
      </div>

      {/* Publishing experience — "Live updates" subheading + paragraph */}
      <div className={`${container} ${gap} flex flex-col gap-8`}>
        <FadeIn className="flex flex-col gap-8 md:max-w-[784px]">
          <p className="text-3xl font-bold text-white" style={helveticaNeue}>
            Live updates
          </p>
          <p className="text-xl leading-normal text-white" style={helveticaNeue}>
            We introduced live updates alongside the existing manual option. Once content
            was approved in Confluence, it could sync to the live site on its own, no
            extra step required, while teams who wanted to review before publishing could
            still choose to. It&rsquo;s a small mechanical change with an outsized effect
            on how the product actually feels to use day to day.
          </p>
        </FadeIn>
      </div>

      {/* Publishing experience — right-aligned screenshot with the "Update strategy"
          modal card overlaid. The modal is positioned relative to this whole (wider)
          container, not the narrower screenshot box — same as the Figma source, where
          it deliberately overflows past the screenshot's own left edge. The screenshot
          stays static; only the modal card (+ its shadow) moves on scroll (Parallax). */}
      <div className={`${container} ${gap} relative`}>
        <FadeIn delayMs={REVEAL_DELAY} className="relative ml-auto aspect-[1067/667] w-full lg:w-[1067px]">
          <Image
            src="/images/scroll-sites/publishing-site-updates-big.png"
            alt="Site updates screen with the update strategy dialog open"
            fill
            sizes="(min-width: 1024px) 1067px, 100vw"
            className="object-cover"
          />
        </FadeIn>

        <FadeIn delayMs={REVEAL_DELAY} className="absolute inset-0">
          <Parallax
            className="absolute inset-0"
            back={null}
            frontClassName="absolute inset-0"
            frontRange={40}
            front={
              <>
                <div
                  className="absolute rounded-[24px] bg-black/20 blur-2xl"
                  style={{ left: "12.75%", top: "39.63%", width: "46.48%", height: "25.49%" }}
                />
                <div
                  className="absolute"
                  style={{ left: "10.77%", top: "37.68%", width: "48.1%", height: "26.39%" }}
                >
                  <Image
                    src="/images/scroll-sites/publishing-update-modal.png"
                    alt="Update strategy dialog: live updates vs. manual updates"
                    fill
                    sizes="(min-width: 1024px) 683px, 55vw"
                    className="object-contain"
                  />
                </div>
              </>
            }
          />
        </FadeIn>
      </div>

      {/* Publishing experience — site issue report screenshot (left) + subheading+paragraph (right) */}
      <div className={`${container} ${gap} flex flex-col gap-12 lg:flex-row`}>
        <FadeIn delayMs={REVEAL_DELAY} className="relative aspect-[800/500] w-full lg:w-[800px] lg:shrink-0">
          <Image
            src="/images/scroll-sites/publishing-issue-report.png"
            alt="Site issue report screen"
            fill
            sizes="(min-width: 1024px) 800px, 100vw"
            className="object-cover"
          />
        </FadeIn>
        <FadeIn delayMs={REVEAL_DELAY} className="flex flex-1 flex-col gap-8 text-white">
          <p className="text-3xl font-bold" style={helveticaNeue}>
            Site issue report
          </p>
          <p className="text-xl leading-normal" style={helveticaNeue}>
            The site issue report scans a site and surfaces things like broken links and
            content references that no longer resolve, flagged clearly, tied back to the
            exact page and content source responsible.
          </p>
        </FadeIn>
      </div>

      {/* ── OUTCOMES — heading + intro + 5-card stat bento grid (CountUp numbers) ── */}
      <div className={`${container} ${sectionGap} ${gapBottom} flex flex-col gap-8`}>
        <FadeIn>
          <h2
            className="break-words text-5xl font-bold leading-none text-[#d9d9d9] sm:text-6xl md:text-7xl"
            style={helveticaNeue}
          >
            Outcomes
          </h2>
        </FadeIn>
        <FadeIn
          delayMs={REVEAL_DELAY}
          className="text-xl leading-normal text-white md:max-w-[784px]"
          style={helveticaNeue}
        >
          <p>
            Numbers only tell part of the story here, but they&rsquo;re worth being
            honest about, including the part that didn&rsquo;t move in a straight line.
          </p>
        </FadeIn>

        <FadeIn delayMs={REVEAL_DELAY} className="mt-8 flex flex-col gap-8">
          <div className="flex flex-col gap-8 lg:flex-row">
            <OutcomeCard {...outcomes[0]} />
            <div className="lg:w-[450px] lg:shrink-0">
              <OutcomeCard {...outcomes[1]} />
            </div>
            <OutcomeCard {...outcomes[2]} />
          </div>
          <div className="flex flex-col gap-8 lg:flex-row">
            <OutcomeCard {...outcomes[3]} />
            <OutcomeCard {...outcomes[4]} />
          </div>
        </FadeIn>
      </div>

      {/* ── OTHER PROJECTS ──────────────────────────────────────────────────── */}
      <div className={`${container} ${sectionGap}`}>
        <FadeIn>
          <h2
            className="break-words text-6xl font-bold leading-none text-white sm:text-7xl md:text-8xl"
            style={helveticaNeue}
          >
            Other <span className={brandGradient}>Projects.</span>
          </h2>
        </FadeIn>
      </div>

      <div className={`${container} ${gap} grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6`}>
        <FadeIn>
          <ProjectCard
            href="/projects/rumble"
            coverSrc="/images/projects/rumble-cover.jpg"
            coverAlt="Rumble project"
            logo={
              <Image
                src="/images/projects/rumble-logo.png"
                alt="Rumble"
                width={378}
                height={90}
                className="h-auto w-24 sm:w-28 md:w-32"
              />
            }
          />
        </FadeIn>

        <FadeIn delayMs={REVEAL_DELAY}>
          <ProjectCard
            href="/projects/royal-enfield"
            coverSrc="/images/projects/royal-enfield-cover.jpg"
            coverAlt="Royal Enfield project"
            logo={
              <Image
                src="/images/projects/royal-enfield-logo.png"
                alt="Royal Enfield"
                width={1000}
                height={145}
                className="h-auto w-24 sm:w-28 md:w-36"
              />
            }
          />
        </FadeIn>
      </div>
    </main>
  );
}

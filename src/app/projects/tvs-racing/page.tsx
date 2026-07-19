import type { Metadata } from "next";
import Image from "next/image";

import { FadeIn } from "@/components/ui/FadeIn";
import { HorizontalCardNav, HorizontalCardRowsNav } from "@/components/ui/HorizontalCardNav";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { helveticaNeue } from "@/lib/fonts";
import { brandGradient, caseStudyGradient as gradientHeading } from "@/lib/gradients";
import { caseStudyRevealDelay, container, gap, gapBottom, sectionGap, sectionPadding } from "@/lib/layout";

export const metadata: Metadata = {
  title: "TVS Racing — Surath Chandra",
  description: "Case study: designing the web experience for TVS Racing.",
};

const REVEAL_DELAY = caseStudyRevealDelay;

const processSteps = [
  "Discovery Workshop & Research",
  "Key Page Wireframes",
  "Visual Exploration",
  "Secondary Wireframes",
  "Visual Designs",
  "Prototyping",
  "Design System",
];

const personas = [
  {
    image: "/images/tvs-racing/persona-card-1.jpg",
    alt: "User persona: Deepak S., TVS Racer, age 27, Bangalore, 12 years experience with TVS. Goals include quick visibility into the race season and connecting with the racing community. Pain points include tracking events across multiple platforms and finding sponsors. Needs include coach guidance, injury-free training, and showcasing achievements. Brands used: Oakley, Alpinestars, Pirelli, Monster Energy.",
  },
  {
    image: "/images/tvs-racing/persona-card-2.jpg",
    alt: "User persona: Jatin Kahal, Human Resources at TVS Customer, age 36, Pune, 3 years experience with TVS. Goals include learning the brand and engaging with the racing community. Pain points include scattered event information and a slow website. Needs include clearer enrollment information and advance newsletters. Brands used: DJI, ESPN, GoPro, Spotify.",
  },
  {
    image: "/images/tvs-racing/persona-card-3.jpg",
    alt: "User persona: Siddharth M, Marketing and Mainland Communication, TVS Sponsor, age 42, Bengaluru, 7+ years experience. Goals include understanding the community for strategic partnerships and growing brand awareness. Pain points include a missing partners section and unclear brand perception. Needs include showcasing past champions and a mobile-first approach. Brands used: Trello, Asana, HubSpot, Google Analytics.",
  },
];

const heuristicCards = [
  "/images/tvs-racing/heuristic-1.jpg",
  "/images/tvs-racing/heuristic-2.jpg",
  "/images/tvs-racing/heuristic-3.jpg",
  "/images/tvs-racing/heuristic-4.jpg",
  "/images/tvs-racing/heuristic-5.jpg",
  "/images/tvs-racing/heuristic-6.jpg",
  "/images/tvs-racing/heuristic-7.jpg",
  "/images/tvs-racing/heuristic-8.jpg",
];

function MetaItem({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 text-2xl not-italic" style={helveticaNeue}>
      <p className="font-medium text-[#86868b]">{label}</p>
      <div className="text-white">{children}</div>
    </div>
  );
}

export default function TvsRacingPage() {
  return (
    <main className={`bg-black ${sectionPadding}`}>
      <div className={container}>
        <FadeIn>
          <Image
            src="/images/tvs-racing/wordmark.png"
            alt="TVS Racing"
            width={996}
            height={146}
            className="h-auto w-56 sm:w-72"
            priority
          />
        </FadeIn>
      </div>

      <div className={`${container} ${gap} flex flex-col gap-12 md:flex-row md:justify-between`}>
        <FadeIn delayMs={REVEAL_DELAY} className="flex flex-col gap-8 md:w-[500px]">
          <MetaItem label="Role">UX/UI Design</MetaItem>
          <MetaItem label="Responsibilities">
            User Research | UX Design |
            <br />
            UI Design
          </MetaItem>
          <MetaItem label="Platform">
            <Image
              src="/images/royal-enfield/platform-icon.svg"
              alt="Mobile & web"
              width={48}
              height={48}
            />
          </MetaItem>
          <MetaItem label="Website/App">
            <a
              href="https://www.tvsmotor.com/tvsracing"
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
          className="text-2xl leading-normal text-white md:max-w-[820px]"
          style={helveticaNeue}
        >
          <p>
            TVS Motor Company approached us to design the web experience for the
            racing division, bringing the thrill and competition of motorsports to
            every fan&rsquo;s screen. We worked closely with the marketing team to
            understand the essence of the brand and create a website with the
            right set of imagery and products to bring the thrill of racing to the
            website.
          </p>
        </FadeIn>
      </div>

      <FadeIn delayMs={REVEAL_DELAY} className={`relative ${gap} aspect-[2880/1400] w-full`}>
        <Image
          src="/images/tvs-racing/hero-card.jpg"
          alt="TVS Racing website preview"
          fill
          sizes="100vw"
          className="object-contain"
        />
      </FadeIn>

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
          className="text-2xl leading-normal text-white md:max-w-[820px]"
          style={helveticaNeue}
        >
          <p>To bring out the adrenaline rush of team TVS racing onto the website.</p>
        </FadeIn>
      </div>

      <FadeIn delayMs={REVEAL_DELAY} className={`${gap} w-full`}>
        <div
          className="flex items-center justify-center px-8 pb-12 pt-16 sm:px-16 sm:pb-16 sm:pt-24 md:px-[150px] md:pb-[100px] md:pt-[150px]"
          style={{
            backgroundImage:
              "linear-gradient(129.62deg, rgb(189, 195, 199) 0%, rgb(44, 62, 80) 100%)",
          }}
        >
          <div className="relative aspect-[2991/1571] w-full max-w-[1800px]">
            <Image
              src="/images/tvs-racing/mockup-scene.png"
              alt="TVS Racing website shown on laptop and mobile mockups"
              fill
              sizes="(min-width: 1420px) 1420px, 100vw"
              className="object-contain"
            />
          </div>
        </div>
      </FadeIn>

      <div className={`${container} ${sectionGap} flex flex-col gap-12 md:flex-row md:justify-between`}>
        <FadeIn>
          <h2
            className={`break-words text-6xl font-bold leading-none sm:text-7xl md:text-8xl ${gradientHeading}`}
            style={helveticaNeue}
          >
            The Process
          </h2>
        </FadeIn>

        <FadeIn delayMs={REVEAL_DELAY} className="flex flex-col gap-8 text-white md:w-[543px]">
          {processSteps.map((step, i) => (
            <div key={step} className="flex items-baseline gap-4" style={helveticaNeue}>
              <p className="w-12 shrink-0 text-3xl font-bold sm:text-4xl">
                {String(i + 1).padStart(2, "0")}.
              </p>
              <p className="text-xl sm:text-2xl">{step}</p>
            </div>
          ))}
        </FadeIn>
      </div>

      <div className={`${container} ${sectionGap}`}>
        <FadeIn>
          <h2
            className={`break-words text-center text-6xl font-bold leading-none sm:text-7xl md:text-8xl ${gradientHeading}`}
            style={helveticaNeue}
          >
            User Personas
          </h2>
        </FadeIn>
      </div>

      <div className={gap}>
        <HorizontalCardNav>
          {personas.map((persona) => (
            <Image
              key={persona.image}
              src={persona.image}
              alt={persona.alt}
              width={1246}
              height={669}
              className="h-auto w-[90vw] max-w-[1246px] shrink-0"
              sizes="(min-width: 1246px) 1246px, 90vw"
            />
          ))}
        </HorizontalCardNav>
      </div>

      <div className={`${container} ${sectionGap} flex flex-col gap-8`}>
        <FadeIn>
          <h2
            className={`break-words text-6xl font-bold leading-none sm:text-7xl md:text-8xl ${gradientHeading}`}
            style={helveticaNeue}
          >
            Competitive Analysis
          </h2>
        </FadeIn>
        <FadeIn
          delayMs={REVEAL_DELAY}
          className="text-2xl leading-normal text-white md:max-w-[1090px]"
          style={helveticaNeue}
        >
          <p>
            A thorough competitive analysis of leading global brands in the
            motorsport niche was conducted to understand how they engage their
            audiences, identify effective user flows, and explore analogous
            experiences that could enhance the user experience for TVS Racing.
          </p>
        </FadeIn>
      </div>

      <FadeIn delayMs={REVEAL_DELAY} className={`relative ${gap} aspect-[3200/2460] w-full`}>
        <Image
          src="/images/tvs-racing/competitive-analysis.jpg"
          alt="Competitive analysis of motorsport brand websites"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </FadeIn>

      <div className={`${container} ${sectionGap} flex flex-col gap-8`}>
        <FadeIn>
          <h2
            className={`break-words text-6xl font-bold leading-none sm:text-7xl md:text-8xl ${gradientHeading}`}
            style={helveticaNeue}
          >
            Heuristic Evaluation
          </h2>
        </FadeIn>
        <FadeIn
          delayMs={REVEAL_DELAY}
          className="text-2xl leading-normal text-white md:max-w-[1090px]"
          style={helveticaNeue}
        >
          <p>
            We ran a heuristic evaluation of the existing website against
            Nielsen&rsquo;s 10 usability principles, surfacing friction points
            across navigation, content hierarchy, and error handling to guide
            the redesign.
          </p>
        </FadeIn>
      </div>

      <div className={gap}>
        <HorizontalCardRowsNav
          leadRowClassName="hz-scroll-inset-lead"
          rows={[
            heuristicCards.slice(0, 4).map((src) => (
              <Image
                key={src}
                src={src}
                alt="Heuristic evaluation card"
                width={629}
                height={355}
                className="h-auto w-[85vw] max-w-[629px] shrink-0"
                sizes="(min-width: 629px) 629px, 85vw"
              />
            )),
            heuristicCards.slice(4, 8).map((src) => (
              <Image
                key={src}
                src={src}
                alt="Heuristic evaluation card"
                width={629}
                height={355}
                className="h-auto w-[85vw] max-w-[629px] shrink-0"
                sizes="(min-width: 629px) 629px, 85vw"
              />
            )),
          ]}
        />
      </div>

      <div className={`${container} ${sectionGap} flex flex-col items-center gap-8 text-center`}>
        {/* w-full is essential here, not cosmetic: inside a flex-col items-center
            container, children default to shrink-wrap their own content width
            instead of taking the row's available width — which means text
            wrapping (and even break-words) has no width to wrap against, so a
            long heading like this can render as one unbroken line wider than
            the viewport and leak into page-wide horizontal scroll. */}
        <FadeIn className="w-full">
          <h2
            className={`break-words text-6xl font-bold leading-none sm:text-7xl md:text-8xl ${gradientHeading}`}
            style={helveticaNeue}
          >
            Information Architecture
          </h2>
        </FadeIn>
        <FadeIn
          delayMs={REVEAL_DELAY}
          className="max-w-[904px] text-2xl leading-normal text-white"
          style={helveticaNeue}
        >
          <p>
            Two information architectures were structured to ensure intuitive
            navigation and clear content hierarchy for an improved user
            experience on the TVS Racing website.
          </p>
        </FadeIn>
      </div>

      <div className={gap}>
        <HorizontalCardNav>
          <Image
            src="/images/tvs-racing/ia-diagram-1.jpg"
            alt="TVS Racing information architecture diagram, primary navigation"
            width={1546}
            height={783}
            className="h-auto w-[90vw] max-w-[1546px] shrink-0"
            sizes="(min-width: 1546px) 1546px, 90vw"
          />
          <Image
            src="/images/tvs-racing/ia-diagram-2.jpg"
            alt="TVS Racing information architecture diagram, secondary navigation"
            width={1420}
            height={887}
            className="h-auto w-[90vw] max-w-[1420px] shrink-0"
            sizes="(min-width: 1420px) 1420px, 90vw"
          />
        </HorizontalCardNav>
      </div>

      <div className={`${container} ${sectionGap}`}>
        <FadeIn>
          <h2
            className={`break-words text-6xl font-bold leading-none sm:text-7xl md:text-8xl ${gradientHeading}`}
            style={helveticaNeue}
          >
            The experience
            <br />
            created
          </h2>
        </FadeIn>
      </div>

      <FadeIn delayMs={REVEAL_DELAY} className={`relative ${gap} ${container} aspect-[1708/957]`}>
        <Image
          src="/images/tvs-racing/final-hero-mockup.jpg"
          alt="TVS Racing RTR 450 product showcase on laptop mockup"
          fill
          sizes="(min-width: 1420px) 1420px, 100vw"
          className="object-cover"
        />
      </FadeIn>

      <FadeIn delayMs={REVEAL_DELAY} className={`relative ${gap} ${container} aspect-[1710/951]`}>
        <Image
          src="/images/tvs-racing/final-banner-collage.jpg"
          alt="TVS Racing highlights: Sunday Highlights motocross and Apache RTR 310 racing DNA, side by side"
          fill
          sizes="(min-width: 1420px) 1420px, 100vw"
          className="object-cover"
        />
      </FadeIn>

      <FadeIn
        delayMs={REVEAL_DELAY}
        className={`relative ${gap} mx-auto w-full max-w-[1420px] aspect-[1713/858] grid grid-cols-[2480fr_899fr] gap-3 sm:gap-4 lg:gap-5`}
      >
        {/* Proportions match the Figma frame exactly (fr tracks preserve the
            618/599/1240/449.5px ratios at any container width) instead of the
            previous single flattened export, which baked in extra side padding
            and didn't actually fill the 1420px container edge-to-edge. */}
        <div className="grid grid-rows-[905fr_764fr] gap-3 sm:gap-4 lg:gap-5">
          <div className="grid grid-cols-[1236fr_1198fr] gap-3 sm:gap-4 lg:gap-5">
            <div className="relative">
              <Image
                src="/images/tvs-racing/final-cards-helmets.png"
                alt="Racing Helmets category card"
                fill
                sizes="(min-width: 1420px) 512px, 36vw"
                className="object-cover"
              />
            </div>
            <div className="relative">
              <Image
                src="/images/tvs-racing/final-cards-jackets.png"
                alt="Riding Gear category card"
                fill
                sizes="(min-width: 1420px) 497px, 35vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="relative">
            <Image
              src="/images/tvs-racing/final-cards-urban-wear.png"
              alt="Urban Wear category card"
              fill
              sizes="(min-width: 1420px) 1028px, 72vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="relative">
          <Image
            src="/images/tvs-racing/final-cards-performance-gear.png"
            alt="TVS Racing Performance Gear model wearing a branded cap and jacket"
            fill
            sizes="(min-width: 1420px) 373px, 26vw"
            className="object-cover"
          />
        </div>
      </FadeIn>

      <FadeIn
        delayMs={REVEAL_DELAY}
        className={`${container} ${gap} text-2xl leading-normal text-white`}
        style={helveticaNeue}
      >
        <p className="md:max-w-[905px]">
          Visually, TVS Racing was to exude racing thrill at every turn. We
          utilised a combination of TVS&rsquo; brand design system, and
          creative abilities to bring out a visually delightful website.
        </p>
      </FadeIn>

      <FadeIn delayMs={REVEAL_DELAY} className={`relative ${gap} ${container} aspect-[1920/1014]`}>
        <Image
          src="/images/tvs-racing/final-color-palette.png"
          alt="TVS Racing color palette: brand red, black, tertiary green, brand blue, neutral white, tertiary yellow"
          fill
          sizes="(min-width: 1420px) 1420px, 100vw"
          className="object-cover"
        />
      </FadeIn>

      <FadeIn delayMs={REVEAL_DELAY} className={`relative ${container} aspect-[1920/1014]`}>
        <Image
          src="/images/tvs-racing/final-blender-band.jpg"
          alt="Blender Pro typography sample in brand red and blue"
          fill
          sizes="(min-width: 1420px) 1420px, 100vw"
          className="object-cover"
        />
      </FadeIn>

      <div className={`${container} ${sectionGap}`}>
        <FadeIn>
          <h2
            className="break-words text-6xl font-bold leading-none text-white sm:text-7xl md:text-8xl"
            style={helveticaNeue}
          >
            Other{" "}
            <span className={brandGradient}>Projects.</span>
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

import type { Metadata } from "next";
import Image from "next/image";

import { FadeIn } from "@/components/ui/FadeIn";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { helveticaNeue } from "@/lib/fonts";
import { gap, gapBottom, sectionGap } from "@/lib/layout";

export const metadata: Metadata = {
  title: "Royal Enfield — Surath Chandra",
  description: "Case study: designing the Royal Enfield riding companion app.",
};

const REVEAL_DELAY = 300;

const gradientHeading =
  "bg-gradient-to-r from-[#8bddfe] to-[#edc1b8] bg-clip-text text-transparent";

const container = "mx-auto w-full max-w-[1420px] px-6 sm:px-8";

const processSteps = [
  "Discovery Workshop & Research",
  "Stakeholder Goal Setting",
  "UX Strategy Roadmap",
  "Information Architecture",
  "Key Page Wireframes",
  "Visual Explorations & Designs",
  "Rapid Prototyping",
  "User Acceptance Testing",
  "Tokenised Design System",
  "Design Evolution",
];

function MetaItem({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 text-2xl not-italic" style={helveticaNeue}>
      <p className="font-medium text-[#86868b]">{label}</p>
      <div className="text-white">{children}</div>
    </div>
  );
}

export default function RoyalEnfieldPage() {
  return (
    <main className="bg-black py-32">
      <div className={container}>
        <FadeIn>
          <Image
            src="/images/royal-enfield/wordmark.png"
            alt="Royal Enfield"
            width={1252}
            height={206}
            className="h-auto w-64 sm:w-80"
            priority
          />
        </FadeIn>
      </div>

      <div className={`${container} ${gap} flex flex-col gap-12 md:flex-row md:justify-between`}>
        <FadeIn delayMs={REVEAL_DELAY} className="flex flex-col gap-8 md:w-[500px]">
          <MetaItem label="Role">UX/UI Design</MetaItem>
          <MetaItem label="Responsibilities">
            UX Design | UX Research |
            <br />
            Visual Design | UAT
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
              href="https://www.royalenfield.com/in/en/re-app/"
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
            Royal Enfield didn&rsquo;t want just another app—they envisioned a true
            riding companion, one that could bring together a diverse audience of
            proud owners, aspiring buyers, and riding enthusiasts under a single
            digital experience. The product had to deliver a deeply emotional,
            premium experience, while managing immersive like 3D bike configuration,
            service bookings, ride events, and telematics.
          </p>
        </FadeIn>
      </div>

      <FadeIn delayMs={REVEAL_DELAY} className={`relative ${gap} aspect-[4096/1707] w-full`}>
        <Image
          src="/images/royal-enfield/banner-1.jpg"
          alt="Royal Enfield app on a motorcycle ride"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </FadeIn>

      <div className={`${container} ${sectionGap} ${gapBottom} flex flex-col gap-8`}>
        <FadeIn>
          <h2
            className={`text-6xl font-bold leading-none sm:text-7xl md:text-8xl ${gradientHeading}`}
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
          <p>
            What made the challenge unique was scale and collaboration. With
            thousands of screens, multiple stakeholders, and five agencies involved
            across modules, consistency and cohesion became critical. Brand identity
            had to be preserved across touchpoints while accommodating each
            designer&rsquo;s creative lens. The visual language needed to feel
            authentically Royal Enfield—rugged, timeless, yet modern and minimal.
            Adding to this was the complexity of maintaining quality and precision
            across both mobile and responsive web journeys.
          </p>
        </FadeIn>
      </div>

      <FadeIn delayMs={REVEAL_DELAY} className={`relative ${gap} aspect-[4096/1991] w-full`}>
        <Image
          src="/images/royal-enfield/banner-2.jpg"
          alt="Royal Enfield app screens"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </FadeIn>

      <div className={`${container} ${sectionGap} flex flex-col gap-12 md:flex-row md:justify-between`}>
        <FadeIn>
          <h2
            className={`text-6xl font-bold leading-none sm:text-7xl md:text-8xl ${gradientHeading}`}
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
            className={`text-6xl font-bold leading-none sm:text-7xl md:text-8xl ${gradientHeading}`}
            style={helveticaNeue}
          >
            The experience
            <br />
            created
          </h2>
        </FadeIn>
      </div>

      <FadeIn
        delayMs={REVEAL_DELAY}
        className={`relative ${gap} ${container} aspect-[3644/2034]`}
      >
        <Image
          src="/images/royal-enfield/collage.jpg"
          alt="Royal Enfield app screen collage"
          fill
          sizes="(min-width: 1420px) 1420px, 100vw"
          className="object-cover"
        />
      </FadeIn>

      <div className={`${container} mt-8 flex flex-col gap-8 sm:flex-row`}>
        <FadeIn delayMs={REVEAL_DELAY} className="relative aspect-[853/994] w-full">
          <Image
            src="/images/royal-enfield/screen-1.jpg"
            alt="Royal Enfield app screen"
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </FadeIn>
        <FadeIn delayMs={REVEAL_DELAY} className="relative aspect-[862/996] w-full">
          <Image
            src="/images/royal-enfield/screen-2.jpg"
            alt="Royal Enfield app screen"
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </FadeIn>
      </div>

      <FadeIn className={`relative ${gap} aspect-[4096/2386] w-full`}>
        <Image
          src="/images/royal-enfield/showcase-4.jpg"
          alt="Royal Enfield app screens"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </FadeIn>

      <div className={`${container} ${gap}`}>
        <FadeIn
          delayMs={REVEAL_DELAY}
          className="text-2xl leading-normal text-white md:max-w-[900px]"
          style={helveticaNeue}
        >
          <p>
            We worked to ensure visual consistency across modules, including
            identifying and resolving instances of micro-level design fragmentation
          </p>
        </FadeIn>
      </div>

      <FadeIn className={`relative ${gap} ${container} aspect-[1420/604]`}>
        <Image
          src="/images/royal-enfield/showcase-1.png"
          alt="Royal Enfield brand color palette"
          fill
          sizes="(min-width: 1420px) 1420px, 100vw"
          className="object-cover"
        />
      </FadeIn>

      <FadeIn className={`relative ${container} aspect-[1420/687]`}>
        <Image
          src="/images/royal-enfield/showcase-2.png"
          alt="Royal Enfield typography specimen"
          fill
          sizes="(min-width: 1420px) 1420px, 100vw"
          className="object-cover"
        />
      </FadeIn>

      <FadeIn className={`relative ${container} aspect-[1420/647]`}>
        <Image
          src="/images/royal-enfield/showcase-3.png"
          alt="Royal Enfield engine telemetry and navigation screens"
          fill
          sizes="(min-width: 1420px) 1420px, 100vw"
          className="object-cover"
        />
      </FadeIn>

      <div className={`${container} ${sectionGap}`}>
        <FadeIn>
          <h2
            className="text-6xl font-bold leading-none text-white sm:text-7xl md:text-8xl"
            style={helveticaNeue}
          >
            Other{" "}
            <span className="bg-gradient-to-r from-[#56b4d3] from-[1.359%] via-[#defc97] via-[46.177%] to-[#348f50] to-[92.427%] bg-clip-text text-transparent">
              Projects.
            </span>
          </h2>
        </FadeIn>

        <div className={`flex flex-col gap-12 sm:flex-row ${gap}`}>
          <FadeIn delayMs={REVEAL_DELAY} className="sm:w-1/2">
            <ProjectCard
              href="/projects/tvs-racing"
              coverSrc="/images/projects/tvs-cover.jpg"
              coverAlt="TVS Racing project"
              logo={
                <Image
                  src="/images/projects/tvs-logo.png"
                  alt="TVS Racing"
                  width={996}
                  height={146}
                  className="h-auto w-28 sm:w-36"
                />
              }
            />
          </FadeIn>
          <FadeIn delayMs={REVEAL_DELAY} className="sm:w-1/2">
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
                  className="h-auto w-24 sm:w-32"
                />
              }
            />
          </FadeIn>
        </div>
      </div>
    </main>
  );
}

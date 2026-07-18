import type { Metadata } from "next";
import Image from "next/image";

import { FadeIn } from "@/components/ui/FadeIn";
import { HorizontalScrollCards } from "@/components/ui/HorizontalScrollCards";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { helveticaNeue } from "@/lib/fonts";
import { gap, gapBottom, gapTop, sectionGap } from "@/lib/layout";

export const metadata: Metadata = {
  title: "Rumble — Surath Chandra",
  description: "Case study: designing the Rumble gaming platform.",
};

const REVEAL_DELAY = 300;

const gradientHeading =
  "bg-gradient-to-r from-[#8bddfe] to-[#edc1b8] bg-clip-text text-transparent";

const container = "mx-auto w-full max-w-[1420px] px-6 sm:px-8";

const processSteps = [
  "Discovery Workshop & Research",
  "Key Page Wireframes",
  "Visual Exploration",
  "Secondary Wireframes",
  "Visual Designs",
  "Prototyping",
  "Design System",
];

const opportunities = [
  {
    number: "01",
    title: "Striking visuals and an easy learning curve",
    body: "We aimed for quick onboarding and entertainment, getting users to play their first game within minutes. We proposed a TikTok-like homepage with game previews and a clear “Play for free” CTA to highlight the pay-to-play option.",
  },
  {
    number: "02",
    title: "Playful and playable; how we gamified a game platform",
    body: "Rumble's visual design emphasizes engagement and playability, featuring futuristic fonts, 3D graphics, and icons for a bold yet approachable look. Its colorful and playful presentation enhances the user experience.",
  },
  {
    number: "03",
    title: "A seamless blend of immersive experiences & accessible gameplay.",
    body: "Using UX laws like Jakob’s Law & Gestalt Principles, we simplified this loud, colorful platform. Users can quickly navigate onboarding & start playing within minutes by focusing on relevant workflows while keeping the rest of the app visible.",
  },
  {
    number: "04",
    title: "There’s a party on Rumble, and you are invited",
    body: "Game invites for multiplayer increased by 50%! Users praised the app’s visual design and playfulness, and we reduced task completion time with effective indicators. Overall, the platform has been well-received.",
  },
];

function MetaItem({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 text-2xl not-italic" style={helveticaNeue}>
      <p className="font-medium text-[#86868b]">{label}</p>
      <div className="text-white">{children}</div>
    </div>
  );
}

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

export default function RumblePage() {
  return (
    <main className="bg-black py-32">
      <div className={container}>
        <FadeIn>
          <Image
            src="/images/projects/rumble-logo.png"
            alt="Rumble"
            width={378}
            height={90}
            className="h-auto w-40 sm:w-52"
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
            Visual Design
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
              href="https://play.google.com/store/apps/details?id=com.robosoft.playverseStage&hl=en_IN&pli=1"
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
            Rumble, an Infoedge ventures funded gaming startup. We collaborated with
            them to create a gaming universe that allowed gamers to play across 200+
            games within the largest gaming community.
            <br />
            <br />
            The app is designed with high end graphics and visuals to engage gamers
            throughout the platform.
          </p>
        </FadeIn>
      </div>

      <FadeIn delayMs={REVEAL_DELAY} className={`relative ${gap} aspect-[1920/805] w-full`}>
        <Image
          src="/images/rumble/hero.jpg"
          alt="Rumble app hero"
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
            How do we engage users and keep them wanting more, focus on personalized
            experiences, regular updates and gamification.
          </p>
        </FadeIn>
      </div>

      <FadeIn delayMs={REVEAL_DELAY} className={`relative ${gap} aspect-[1920/788] w-full`}>
        <Image
          src="/images/rumble/screens-banner.jpg"
          alt="Rumble app screens"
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

      <HorizontalScrollCards
        header={
          <FadeIn className={container}>
            <h2
              className={`text-6xl font-bold leading-none sm:text-7xl md:text-8xl ${gradientHeading}`}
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

      <div className={`${container} ${gapTop} flex justify-end`}>
        <FadeIn>
          <h2
            className={`text-6xl font-bold leading-none sm:text-7xl md:text-8xl ${gradientHeading}`}
            style={helveticaNeue}
          >
            Secondary Wireframes
          </h2>
        </FadeIn>
      </div>

      <FadeIn
        delayMs={REVEAL_DELAY}
        className="relative mt-16 overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(1deg, rgb(75, 69, 157) 2%, rgb(44, 79, 83) 45%, rgb(0, 0, 0) 90%)",
        }}
      >
        {/* The gradient container spans full width, but the image itself is a
            fixed-height (2000px) box whose width tracks the container between
            1000px and 2128px — object-cover crops the sides in as it narrows,
            and shows almost the full image uncropped at its 2128px max. */}
        <div className="relative mx-auto h-[2000px] w-full min-w-[1000px] max-w-[2128px]">
          <Image
            src="/images/rumble/secondary-wireframes-collage.png"
            alt="Secondary wireframes: tournament lobby, badges, wallet, and Air Fortress game screens"
            fill
            sizes="(max-width: 1000px) 1000px, (min-width: 2128px) 2128px, 100vw"
            className="object-cover"
          />
        </div>
      </FadeIn>

      <div className={`${container} ${sectionGap} flex flex-col gap-16`}>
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

        <FadeIn
          delayMs={REVEAL_DELAY}
          className="flex flex-col gap-8 text-2xl leading-normal text-white"
          style={helveticaNeue}
        >
          <p className="md:max-w-[80%]">
            The experience is built around one idea: get players into a game fast,
            and give them reasons to stay. A preview-driven home feed and
            streamlined onboarding take new users from install to first match in
            minutes.
          </p>
          <p className="md:max-w-[80%]">
            From there, tournaments, leaderboards, and multiplayer invites turn solo
            play into something social — while real rewards and cashback close the
            loop, making every session feel like it counts. Bold 3D visuals and a
            snappy, Gen-Z-ready aesthetic hold it all together without ever getting
            in the way of gameplay.
          </p>
        </FadeIn>
      </div>

      <FadeIn delayMs={REVEAL_DELAY} className={`relative ${gap} aspect-[1920/957] w-full`}>
        <Image
          src="/images/rumble/screens-banner-2.jpg"
          alt="Rumble app screens"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </FadeIn>

      <div className={`${container} ${gap} flex flex-col gap-8 sm:flex-row`}>
        <FadeIn delayMs={REVEAL_DELAY} className="relative aspect-[662/765] w-full">
          <Image
            src="/images/rumble/graphic-1.jpg"
            alt="Rumble reward graphic"
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-contain"
          />
        </FadeIn>
        <FadeIn delayMs={REVEAL_DELAY} className="relative aspect-[660/763] w-full">
          <Image
            src="/images/rumble/graphic-2.jpg"
            alt="Rumble reward graphic"
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-contain"
          />
        </FadeIn>
      </div>

      <FadeIn delayMs={REVEAL_DELAY} className={`relative ${gap} aspect-[1920/1120] w-full`}>
        <Image
          src="/images/rumble/graphic-wide.jpg"
          alt="Rumble rewards and cashback"
          fill
          sizes="100vw"
          className="object-contain"
        />
      </FadeIn>

      <div className={`${container} ${gap}`}>
        <FadeIn
          delayMs={REVEAL_DELAY}
          className="text-2xl leading-normal text-white md:max-w-[900px]"
          style={helveticaNeue}
        >
          <p>
            Speaking to the sensibilities of Gen-Z, the colours and visual appeal
            had to be catchy and snappy from moment 1, drawing users in through
            visuals, and retaining them through gameplay.
          </p>
        </FadeIn>
      </div>

      <div
        className={`${gap} flex flex-col items-center`}
        style={{
          backgroundImage:
            "linear-gradient(71deg, rgb(0, 0, 29) 28.5%, rgb(33, 0, 63) 98.5%)",
        }}
      >
        <div className={`${container} ${gap}`}>
          <FadeIn>
            <h2
              className="text-6xl font-bold leading-none text-white sm:text-7xl md:text-8xl"
              style={helveticaNeue}
            >
              Color Palette
            </h2>
          </FadeIn>
        </div>

        <FadeIn
          delayMs={REVEAL_DELAY}
          className={`${gap} grid w-full max-w-[1640px] grid-cols-3 gap-4 px-6 sm:grid-cols-5 sm:px-8`}
        >
          {["palette-1", "palette-2", "palette-3", "palette-4", "palette-5"].map((p) => (
            <div key={p} className="relative aspect-[293/610] w-full">
              <Image
                src={`/images/rumble/${p}.jpg`}
                alt="Rumble color palette swatch"
                fill
                sizes="(min-width: 1024px) 300px, (min-width: 640px) 30vw, 45vw"
                className="object-cover"
              />
            </div>
          ))}
        </FadeIn>

        <FadeIn className={`relative ${gap} aspect-[2880/1520] w-full`}>
          <Image
            src="/images/rumble/palette-banner.jpg"
            alt="Rumble Gen-Z gaming rewards"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </FadeIn>

        <div className={`${gap} flex w-full flex-col items-center bg-[#111] py-20`}>
          <FadeIn
            delayMs={REVEAL_DELAY}
            className="grid w-full max-w-[1640px] grid-cols-1 gap-8 px-6 sm:grid-cols-2 sm:px-8"
          >
            <div className="relative aspect-[900/854] w-full">
              <Image
                src="/images/rumble/reward-1.jpg"
                alt="Rumble reward screen"
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[621/592] w-full overflow-hidden rounded-[10px]">
              <Image
                src="/images/rumble/reward-2.jpg"
                alt="Rumble reward screen"
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </div>

      <FadeIn className="relative aspect-[1920/972] w-full">
        <Image
          src="/images/rumble/closing-banner.jpg"
          alt="Rumble app closing visual"
          fill
          sizes="100vw"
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
              href="/projects/royal-enfield"
              coverSrc="/images/projects/royal-enfield-cover.jpg"
              coverAlt="Royal Enfield project"
              logo={
                <Image
                  src="/images/projects/royal-enfield-logo.png"
                  alt="Royal Enfield"
                  width={1000}
                  height={145}
                  className="h-auto w-28 sm:w-36"
                />
              }
            />
          </FadeIn>
        </div>
      </div>
    </main>
  );
}

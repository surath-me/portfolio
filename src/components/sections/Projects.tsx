import Image from "next/image";

import { FadeIn } from "@/components/ui/FadeIn";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { helveticaNeue } from "@/lib/fonts";
import { brandGradient } from "@/lib/gradients";
import { sectionPadding } from "@/lib/layout";

export function Projects() {
  return (
    <section id="projects" className={`bg-black ${sectionPadding}`}>
      <div className="mx-auto flex w-full max-w-[1420px] flex-col gap-12 px-4 sm:gap-16 sm:px-6 lg:gap-20 lg:px-8">
        <FadeIn>
          <h2
            className="break-words text-6xl font-bold leading-none text-white sm:text-7xl md:text-8xl"
            style={helveticaNeue}
          >
            My{" "}
            <span className={brandGradient}>Projects.</span>
          </h2>
        </FadeIn>

        <div className="flex flex-col gap-4 sm:gap-12 lg:gap-20">
          <FadeIn>
            <ProjectCard
              href="/projects/scroll-support-hub"
              coverSrc="/images/projects/scroll-support-hub-cover.svg"
              coverAlt="Scroll Support Hub project"
              logo={
                <p className="text-2xl text-[#0a1a44] sm:text-3xl md:text-4xl" style={helveticaNeue}>
                  <span className="font-normal">Scroll</span>{" "}
                  <span className="font-semibold">Support Hub</span>
                </p>
              }
              overlay={
                <div
                  className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-[#0a1a44]/85 px-4 py-2 text-sm text-white backdrop-blur-sm sm:bottom-8 sm:right-8 sm:text-base"
                  style={helveticaNeue}
                >
                  <svg
                    aria-hidden
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-4"
                  >
                    <rect x="4" y="10" width="16" height="11" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>
                  Password protected
                </div>
              }
              priority
            />
          </FadeIn>

          <FadeIn>
            <ProjectCard
              href="/projects/scroll-sites"
              coverSrc="/images/projects/scroll-sites-cover.png"
              coverAlt="Scroll Sites project"
              logo={
                <div className="flex items-center gap-3 sm:gap-4">
                  <Image
                    src="/images/projects/scroll-sites-logo.png"
                    alt=""
                    width={144}
                    height={144}
                    className="size-10 sm:size-14 md:size-16"
                  />
                  <p className="text-2xl text-white sm:text-3xl md:text-4xl" style={helveticaNeue}>
                    <span className="font-normal">Scroll</span>{" "}
                    <span className="font-semibold">Sites</span>
                  </p>
                </div>
              }
            />
          </FadeIn>

          <FadeIn>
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
                  className="h-auto w-32 sm:w-44 md:w-64"
                />
              }
            />
          </FadeIn>

          <FadeIn>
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
                  className="h-auto w-32 sm:w-44 md:w-64"
                />
              }
            />
          </FadeIn>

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
                  className="h-auto w-24 sm:w-32 md:w-44"
                />
              }
            />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

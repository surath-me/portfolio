import Image from "next/image";

import { FadeIn } from "@/components/ui/FadeIn";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { helveticaNeue } from "@/lib/fonts";

export function Projects() {
  return (
    <section id="projects" className="bg-black py-16 md:py-32">
      <div className="mx-auto flex w-full max-w-[1420px] flex-col gap-16 px-6 sm:gap-20 sm:px-8">
        <FadeIn>
          <h2
            className="text-6xl font-bold leading-none text-white sm:text-7xl md:text-8xl"
            style={helveticaNeue}
          >
            My{" "}
            <span className="bg-gradient-to-r from-[#56b4d3] from-[1.359%] via-[#defc97] via-[46.177%] to-[#348f50] to-[92.427%] bg-clip-text text-transparent">
              Projects.
            </span>
          </h2>
        </FadeIn>

        <div className="flex flex-col gap-20">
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

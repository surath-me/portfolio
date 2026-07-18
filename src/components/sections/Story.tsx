import { FadeIn } from "@/components/ui/FadeIn";
import { helveticaNeue } from "@/lib/fonts";

const container = "mx-auto w-full max-w-[1420px] px-6 sm:px-8";

const gradientHeading =
  "bg-gradient-to-r from-[#56b4d3] from-[1.359%] to-[#348f50] to-[92.427%] bg-clip-text text-transparent";

export function Story() {
  return (
    <section className="bg-black pt-16 pb-28 md:pt-32 md:pb-[256px]">
      <div className={`${container} flex flex-col gap-10 sm:gap-14`}>
        <FadeIn>
          <h2
            className="text-6xl font-bold leading-none text-white sm:text-7xl md:text-8xl"
            style={helveticaNeue}
          >
            My <span className={gradientHeading}>Story.</span>
          </h2>
        </FadeIn>

        <div
          className="max-w-[994px] text-2xl leading-normal text-[#86868b]"
          style={helveticaNeue}
        >
          <FadeIn delayMs={300}>
            <p className="mb-6">
              I&rsquo;m a{" "}
              <span className="font-bold text-white">
                product designer with an engineer&rsquo;s instincts
              </span>
              . I started out studying Electrical Engineering — tinkering with Arduino and
              sensors — before discovering UI/UX in 2020, and the two have shaped how I work
              ever since: I design things that are not just polished, but{" "}
              <span className="font-bold text-white">realistic and buildable</span>, because I
              can read and write HTML, CSS, and JS well enough to speak the same language as
              the engineers I work with.
            </p>
          </FadeIn>
          <FadeIn delayMs={450}>
            <p className="mb-6">
              My path here: freelance UI/UX work worldwide → two years at Onething Design in
              India, where I sharpened my craft on brand-led digital products → a Master&rsquo;s
              in Germany, alongside two years as a part-time UX Designer at Robert Bosch → and
              now, <span className="font-bold text-white">Product Designer at K15t</span>,
              shaping the experience of Scroll Sites.
            </p>
          </FadeIn>
          <FadeIn delayMs={600}>
            <p>
              <span className="font-bold text-white">
                Best part? I absolutely love what I do!
              </span>{" "}
              😍
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

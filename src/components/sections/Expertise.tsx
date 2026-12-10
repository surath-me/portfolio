import { FadeIn } from "@/components/ui/FadeIn";
import { HorizontalCardNav } from "@/components/ui/HorizontalCardNav";
import { helveticaNeue } from "@/lib/fonts";
import { brandGradientSubtle as gradientHeading } from "@/lib/gradients";
import { container, gap, sectionPadding } from "@/lib/layout";

const expertiseCards = [
  {
    lines: ["Product", "Design"],
    description: "Not just UI/UX — framing the problem, shaping the solution, seeing it through.",
  },
  {
    lines: ["Design", "Engineering"],
    description: "I ship my own designs in React and TypeScript, from Figma to production.",
  },
  {
    lines: ["Design", "Systems"],
    description: "Built one from scratch at Bosch, scaled them across platforms since.",
  },
  {
    lines: ["Prototyping"],
    description: "This portfolio you’re looking at is the proof!",
  },
  {
    lines: ["Motion", "Designs"],
    description: "After Effects Ninja in the making.",
  },
];

// sm:text-5xl ships its own default line-height (1), which would otherwise override
// leading-[1.2] once that breakpoint applies — repeat it at every size step to pin it.
const titleTextClasses =
  "text-4xl font-bold leading-[1.2] sm:text-5xl sm:leading-[1.2] md:text-[64px] md:leading-[1.2]";

function ExpertiseCard({ lines, description }: { lines: string[]; description: string }) {
  return (
    <div className="group relative aspect-square w-[80vw] max-w-[500px] shrink-0 cursor-pointer overflow-clip bg-[#161616]">
      <div className="absolute inset-x-6 bottom-[60px] flex flex-col sm:inset-x-8 md:inset-x-[46px]">
        <div className="flex flex-col">
          {lines.map((line, i) => (
            <div key={line} className={`relative ${i > 0 ? "-mt-[0.5em]" : ""}`}>
              {/* Always-gradient text underneath; the white layer on top fades out on hover to reveal it. */}
              <p
                aria-hidden
                className={`${titleTextClasses} bg-gradient-to-r from-[#3494e6] to-[#ec6ead] bg-clip-text text-transparent`}
                style={helveticaNeue}
              >
                {line}
              </p>
              <p
                className={`${titleTextClasses} absolute inset-0 text-white transition-opacity duration-300 ease-out group-hover:opacity-0`}
                style={helveticaNeue}
              >
                {line}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-hover:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <p
              className="max-w-[305px] pt-6 text-lg text-[#bdbdbd] opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 md:pt-8 md:text-xl"
              style={helveticaNeue}
            >
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Expertise() {
  return (
    <section className={`bg-black ${sectionPadding}`}>
      <div className={container}>
        <FadeIn>
          <h2
            // break-words guards very narrow screens (below ~305px): at text-6xl
            // the word "generalist" alone is wider than the available column, and
            // with no word-break rule the browser refuses to wrap mid-word and lets
            // it overflow the container instead — which was leaking into page-wide
            // horizontal scroll (the same "grey strip" symptom as the pl-40% bug,
            // just triggered at a much narrower width). This only ever kicks in
            // when a single word genuinely can't fit on its own line.
            className="break-words text-6xl font-bold text-white sm:text-7xl md:text-8xl"
            style={helveticaNeue}
          >
            <span className="block leading-none">A generalist focused on</span>
            {/* The 40% left offset + nowrap is a large-desktop-only staggered layout.
                At md the heading is text-8xl (96px), so "Product building." is ~722px
                wide; combined with the 40%-of-container indent it only actually fits
                once the container inner width reaches ~1203px (viewport ≈ 1267px).
                Gating it to min-[1300px] (a safe margin past that) is what prevents
                the indented single line from spilling past the container and creating
                page-wide horizontal scroll (the grey strip on the right). Below that
                width it sits flush left and wraps normally, exactly like mobile. */}
            <span
              className={`block leading-[1.2] min-[1300px]:whitespace-nowrap min-[1300px]:pl-[40%] ${gradientHeading}`}
            >
              Product building.
            </span>
          </h2>
        </FadeIn>
      </div>

      <div className={gap}>
        <HorizontalCardNav jumpToEnds>
          {expertiseCards.map((card) => (
            <ExpertiseCard key={card.lines.join(" ")} {...card} />
          ))}
        </HorizontalCardNav>
      </div>
    </section>
  );
}

import { FadeIn } from "@/components/ui/FadeIn";
import { HorizontalCardNav } from "@/components/ui/HorizontalCardNav";
import { helveticaNeue } from "@/lib/fonts";
import { gap } from "@/lib/layout";

const container = "mx-auto w-full max-w-[1420px] px-6 sm:px-8";

const gradientHeading =
  "bg-gradient-to-r from-[#56b4d3] from-[1.359%] to-[#348f50] to-[92.427%] bg-clip-text text-transparent";

const expertiseCards = [
  {
    lines: ["Product", "Design"],
    description: "Not just UI/UX, the whole of product design is my forte!",
  },
  {
    lines: ["Visual", "Design"],
    description: "Yeah, I can make it pop pretty darn well.",
  },
  {
    lines: ["Design", "Systems"],
    description: "Almost getting the hang of it",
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
              className="max-w-[305px] pt-6 text-lg text-[#bdbdbd] opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 md:pt-8 md:text-2xl"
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
    <section className="bg-black py-16 md:py-32">
      <div className={container}>
        <FadeIn>
          <h2
            className="text-6xl font-bold text-white sm:text-7xl md:text-8xl"
            style={helveticaNeue}
          >
            <span className="block leading-none">A generalist focused on</span>
            <span className={`block whitespace-nowrap pl-[40%] leading-[1.2] ${gradientHeading}`}>
              Product design.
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

import { FitText } from "@/components/ui/FitText";
import { helveticaNeue } from "@/lib/fonts";
import { brandGradient } from "@/lib/gradients";

const heroFont = helveticaNeue;

const heroContentWidth = "mx-auto w-full max-w-[55rem] px-8";

// Desktop-size ceilings for each hero line, in px (these match the old xl:
// sizes). FitText solves the actual size continuously between 0 and this cap
// as the viewport narrows, instead of jumping between fixed breakpoints —
// the text always fills the available width (inside the 32px padding) up
// until the cap itself already fits, at which point it stops growing.
const HI_THERE_MAX_PX = 235; // 14.6875rem
const I_AM_SURATH_MAX_PX = 150; // 9.375rem

function Intro() {
  return (
    <div
      className={`motion-reduce:animate-none motion-reduce:opacity-100 absolute inset-x-0 bottom-[64px] ${heroContentWidth} animate-fade-in text-left text-base font-medium leading-normal text-[#86868b] opacity-0 [animation-delay:1100ms] sm:text-xl md:text-2xl`}
      style={heroFont}
    >
      <p className="text-white">
        <span className="text-[#86868b]">Greetings</span> 👋🏽
      </p>
      <p>
        I am a <span className="text-white">Product Designer</span> at{" "}
        <span className="text-white">K15t,</span>
      </p>
      <p>currently living in Stuttgart, Germany</p>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-black">
      <div className={`${heroContentWidth} mb-32 flex flex-col text-left`} style={heroFont}>
        <FitText maxFontSizePx={HI_THERE_MAX_PX} className="font-bold leading-none text-white" style={heroFont}>
          <span className="motion-reduce:animate-none motion-reduce:opacity-100 inline-block animate-slide-up-fade opacity-0 [animation-delay:200ms]">
            Hi there
          </span>
        </FitText>
        <FitText maxFontSizePx={I_AM_SURATH_MAX_PX} className="font-bold leading-none text-white" style={heroFont}>
          <span className="motion-reduce:animate-none motion-reduce:opacity-100 inline-block animate-slide-up-fade opacity-0 [animation-delay:400ms]">
            I am
          </span>{" "}
          <span
            className={`motion-reduce:animate-none motion-reduce:opacity-100 inline-block animate-surath-in bg-[length:300%_300%] opacity-0 ${brandGradient}`}
          >
            Surath.
          </span>
        </FitText>
      </div>

      <Intro />
    </section>
  );
}

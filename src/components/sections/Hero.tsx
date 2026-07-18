import { helveticaNeue } from "@/lib/fonts";

const heroFont = helveticaNeue;

const heroContentWidth = "mx-auto w-full max-w-[55rem] px-6 sm:px-8";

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
        <p
          className="whitespace-nowrap text-6xl font-bold leading-none text-white sm:text-8xl lg:text-9xl xl:text-[14.6875rem]"
          style={heroFont}
        >
          <span className="motion-reduce:animate-none motion-reduce:opacity-100 inline-block animate-slide-up-fade opacity-0 [animation-delay:200ms]">
            Hi there
          </span>
        </p>
        <p
          className="whitespace-nowrap text-4xl font-bold leading-none text-white sm:text-6xl lg:text-8xl xl:text-[9.375rem]"
          style={heroFont}
        >
          <span className="motion-reduce:animate-none motion-reduce:opacity-100 inline-block animate-slide-up-fade opacity-0 [animation-delay:400ms]">
            I am
          </span>{" "}
          <span className="motion-reduce:animate-none motion-reduce:opacity-100 inline-block animate-surath-in bg-gradient-to-r from-[#56b4d3] from-[1.359%] via-[#defc97] via-[46.177%] to-[#348f50] to-[92.427%] bg-[length:300%_300%] bg-clip-text text-transparent opacity-0">
            Surath.
          </span>
        </p>
      </div>

      <Intro />
    </section>
  );
}

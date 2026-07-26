import { FadeIn } from "@/components/ui/FadeIn";
import { helveticaNeue } from "@/lib/fonts";

const container = "mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-[160px]";

function SocialCircle({
  href,
  label,
  gradient,
  className,
}: {
  href: string;
  label: string;
  gradient: string;
  className: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`absolute flex aspect-square items-center justify-center rounded-full text-center text-lg font-medium text-white transition-transform duration-300 ease-out hover:scale-105 sm:text-2xl ${gradient} ${className}`}
      style={helveticaNeue}
    >
      {label}
    </a>
  );
}

export function Contact() {
  return (
    <section id="contact" className="bg-[#1f1f1f] py-16">
      <div className={`${container} flex flex-col items-center gap-16 lg:flex-row lg:justify-between`}>
        <FadeIn className="flex flex-col items-center gap-8 text-center lg:items-start lg:text-left">
          <h2 className="w-full break-words text-5xl font-bold text-white sm:text-6xl" style={helveticaNeue}>
            Thank you
          </h2>
          <p className="max-w-md text-xl text-[#86868b]" style={helveticaNeue}>
            Don&rsquo;t have a good day, have a great day.
          </p>
        </FadeIn>

        <FadeIn
          delayMs={300}
          className="relative aspect-[722/534] w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[540px]"
        >
          <SocialCircle
            href="https://drive.google.com/file/d/13dfNdFoqm5HzL3fLcdkzQg748B7BvjPQ/view?usp=sharing"
            label="Resume"
            gradient="bg-gradient-to-r from-[#56b4d3] to-[#348f50]"
            className="left-0 top-[42.7%] w-[42.4%]"
          />
          <SocialCircle
            href="https://www.behance.net/surathchandra"
            label="Behance"
            gradient="bg-gradient-to-br from-[#1769ff] to-[#053eff]"
            className="left-[43.5%] top-0 w-[56.5%]"
          />
        </FadeIn>
      </div>
    </section>
  );
}

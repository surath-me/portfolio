import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  href?: string;
  coverSrc: string;
  coverAlt: string;
  logo?: React.ReactNode;
  overlay?: React.ReactNode;
  priority?: boolean;
};

export function ProjectCard({
  href,
  coverSrc,
  coverAlt,
  logo,
  overlay,
  priority,
}: ProjectCardProps) {
  const content = (
    <>
      <Image
        src={coverSrc}
        alt={coverAlt}
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {overlay}

      {logo && (
        <div className="absolute left-6 top-6 sm:left-10 sm:top-8 md:left-14 md:top-10">
          {logo}
        </div>
      )}

      <div className="absolute inset-x-0 top-0 h-[10px] w-0 bg-white transition-[width] duration-500 ease-out group-hover:w-full" />
    </>
  );

  const className =
    "group relative block aspect-[1420/740] w-full overflow-hidden bg-neutral-900";

  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return <div className={className}>{content}</div>;
}

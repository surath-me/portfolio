import Link from "next/link";

import { helveticaNeue } from "@/lib/fonts";

function Logo() {
  return (
    <div className="relative size-[52px] shrink-0 overflow-hidden border-[0.723px] border-white/[0.21] bg-black">
      <div className="absolute left-[23.28px] top-[23.28px] size-[19px] bg-white" />
      <div
        className="absolute left-[8.28px] top-[8.28px] size-[27px]"
        style={{
          backgroundImage:
            "linear-gradient(49.5deg, rgb(86, 180, 211) 62.65%, rgb(52, 143, 80) 165.19%)",
        }}
      />
    </div>
  );
}

export function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-[rgba(18,18,18,0.28)] px-4 py-4 backdrop-blur-[40px] sm:px-8 sm:py-6">
      <Link href="/">
        <Logo />
      </Link>
      <Link
        href="/"
        className="text-base text-white/60 transition-colors hover:text-white sm:text-2xl"
        style={helveticaNeue}
      >
        Home
      </Link>
    </nav>
  );
}

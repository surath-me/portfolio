import Link from "next/link";

import { helveticaNeue } from "@/lib/fonts";

function Logo() {
  return (
    <div className="relative size-[42px] shrink-0 overflow-hidden border-[0.584px] border-white/[0.21] bg-black">
      <div className="absolute left-[18.8px] top-[18.8px] size-[15.35px] bg-white" />
      <div
        className="absolute left-[6.69px] top-[6.69px] size-[21.81px]"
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
    <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-[rgba(18,18,18,0.28)] px-4 py-4 backdrop-blur-[40px] sm:px-6 sm:py-5 lg:px-8 lg:py-6">
      <Link href="/">
        <Logo />
      </Link>
      <Link
        href="/"
        className="text-[16px] font-medium text-white/60 transition-colors hover:text-white"
        style={helveticaNeue}
      >
        About
      </Link>
    </nav>
  );
}

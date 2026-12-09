import type { Metadata } from "next";

import { ProtectedCaseStudy } from "@/components/ui/ProtectedCaseStudy";
import { helveticaNeue } from "@/lib/fonts";
import { brandGradient } from "@/lib/gradients";
import { container, sectionPadding } from "@/lib/layout";

// Locked case study — see ProtectedCaseStudy / src/lib/caseStudyAccess.ts.
export const metadata: Metadata = {
  title: "Scroll Support Hub — Surath Chandra",
  description: "Case study: Scroll Support Hub.",
  robots: { index: false, follow: false },
};

export default function ScrollSupportHubPage() {
  return (
    <ProtectedCaseStudy slug="scroll-support-hub" title="Scroll Support Hub">
      <main className={`min-h-screen bg-black ${sectionPadding}`}>
        <div className={`${container} pt-24`} style={helveticaNeue}>
          <h1 className={`text-6xl font-bold leading-[1.2] sm:text-7xl md:text-8xl ${brandGradient}`}>
            Scroll Support Hub
          </h1>
          <p className="mt-8 text-xl text-[#86868b]">Case study content coming soon.</p>
        </div>
      </main>
    </ProtectedCaseStudy>
  );
}

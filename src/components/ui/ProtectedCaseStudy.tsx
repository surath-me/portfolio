import { cookies } from "next/headers";

import { PasswordGate } from "@/components/ui/PasswordGate";
import { isUnlockTokenValid, unlockCookieName } from "@/lib/caseStudyAccess";

type ProtectedCaseStudyProps = {
  slug: string;
  title: string;
  children: React.ReactNode;
};

// Wrap a case study page's content with this to lock it behind the shared
// password. The check runs on the server, so while locked, the real content is
// never rendered or sent to the browser — only the password form is.
//
// Usage (in src/app/projects/<slug>/page.tsx):
//   export const metadata = { ..., robots: { index: false, follow: false } };
//   export default function Page() {
//     return <ProtectedCaseStudy slug="<slug>" title="…"><Content /></ProtectedCaseStudy>;
//   }
export function ProtectedCaseStudy({ slug, title, children }: ProtectedCaseStudyProps) {
  const token = cookies().get(unlockCookieName(slug))?.value;
  if (!isUnlockTokenValid(slug, token)) {
    return <PasswordGate slug={slug} title={title} />;
  }
  return <>{children}</>;
}

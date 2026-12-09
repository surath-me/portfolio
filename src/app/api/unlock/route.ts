import { NextResponse } from "next/server";

import {
  SLUG_PATTERN,
  UNLOCK_MAX_AGE_SECONDS,
  isPasswordCorrect,
  unlockCookieName,
  unlockCookiePath,
  unlockToken,
} from "@/lib/caseStudyAccess";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let slug: unknown;
  let password: unknown;
  try {
    ({ slug, password } = await request.json());
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (typeof slug !== "string" || !SLUG_PATTERN.test(slug) || typeof password !== "string") {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const token = unlockToken(slug);
  if (!token || !isPasswordCorrect(password)) {
    // Small fixed delay slows down scripted guessing.
    await new Promise((resolve) => setTimeout(resolve, 600));
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(unlockCookieName(slug), token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: unlockCookiePath(slug),
    maxAge: UNLOCK_MAX_AGE_SECONDS,
  });
  return response;
}

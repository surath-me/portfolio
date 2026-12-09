import { createHash, createHmac, timingSafeEqual } from "node:crypto";

// Password-protected case studies.
//
// One shared password, read from the CASE_STUDY_PASSWORD env var (set it in
// Vercel → Project Settings → Environment Variables, and in .env.local for
// local dev — see .env.example). If it's unset, every locked case study stays
// locked: failing closed beats accidentally publishing something private.
//
// On a correct password the unlock route sets an httpOnly cookie holding an
// HMAC of the slug, keyed with the password. The cookie never contains the
// password itself, can't be forged without it, and rotating the password
// invalidates every existing cookie.

export const UNLOCK_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

export const SLUG_PATTERN = /^[a-z0-9-]+$/;

export function unlockCookieName(slug: string) {
  return `cs_unlock_${slug}`;
}

export function unlockCookiePath(slug: string) {
  return `/projects/${slug}`;
}

function sha256(value: string) {
  return createHash("sha256").update(value).digest();
}

export function isPasswordCorrect(attempt: string): boolean {
  const expected = process.env.CASE_STUDY_PASSWORD;
  if (!expected) return false;
  // Hash both sides so timingSafeEqual gets equal-length buffers regardless of input.
  return timingSafeEqual(sha256(attempt), sha256(expected));
}

export function unlockToken(slug: string): string | null {
  const secret = process.env.CASE_STUDY_PASSWORD;
  if (!secret) return null;
  return createHmac("sha256", secret).update(slug).digest("hex");
}

export function isUnlockTokenValid(slug: string, token: string | undefined): boolean {
  if (!token) return false;
  const expected = unlockToken(slug);
  if (!expected) return false;
  return timingSafeEqual(sha256(token), sha256(expected));
}

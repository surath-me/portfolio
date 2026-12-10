import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

import { Navbar } from "@/components/Navbar";
import { SmoothScroll } from "@/components/SmoothScroll";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

// Required for the auto-generated og:image / twitter:image tags (see
// opengraph-image.png / twitter-image.png below) to resolve to an absolute
// URL — without it Next.js falls back to localhost in production, which
// social platforms can't fetch when a link is shared. Prefers Vercel's own
// production-domain env var (follows a custom domain if one is attached)
// over the deployment-specific VERCEL_URL, so previews keep working through
// a domain change without a code edit.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

const title = "Surath Chandra — Portfolio";
const description =
  "Surath Chandra's product builder portfolio — case studies in product design, engineering, research, and prototyping.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  // The actual image is picked up automatically from opengraph-image.png /
  // twitter-image.png (Next.js file convention, same directory) — a
  // screenshot of the homepage hero section. Title/description here are what
  // show up alongside that image on link previews.
  openGraph: {
    title,
    description,
    siteName: title,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} overflow-x-hidden antialiased motion-reduce:animate-none motion-reduce:opacity-100 animate-fade-in opacity-0`}
      >
        <SmoothScroll />
        <Navbar />
        {children}
      </body>
    </html>
  );
}

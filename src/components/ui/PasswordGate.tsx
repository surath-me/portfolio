"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { helveticaNeue } from "@/lib/fonts";
import { brandGradient } from "@/lib/gradients";
import { container } from "@/lib/layout";

type PasswordGateProps = {
  slug: string;
  title: string;
};

export function PasswordGate({ slug, title }: PasswordGateProps) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!password || status === "loading") return;
    setStatus("loading");
    try {
      const res = await fetch("/api/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, password }),
      });
      if (res.ok) {
        // Cookie is set — re-run the server component so it renders the real page.
        router.refresh();
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="flex min-h-screen items-center bg-black py-24">
      <div className={container}>
        <div className="mx-auto flex max-w-md flex-col gap-8" style={helveticaNeue}>
          <div className="flex flex-col gap-4">
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-8 text-[#86868b]"
            >
              <rect x="4" y="10" width="16" height="11" rx="2" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3" />
            </svg>
            <h1 className={`text-5xl font-bold leading-[1.2] sm:text-6xl ${brandGradient}`}>
              {title}
            </h1>
            <p className="text-xl text-[#86868b]">
              This case study is password protected. Enter the password to view it.
            </p>
          </div>

          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            <label htmlFor="case-study-password" className="sr-only">
              Password
            </label>
            <input
              id="case-study-password"
              type="password"
              autoComplete="current-password"
              autoFocus
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (status === "error") setStatus("idle");
              }}
              placeholder="Password"
              aria-invalid={status === "error"}
              aria-describedby={status === "error" ? "case-study-password-error" : undefined}
              className="w-full rounded-full border border-white/20 bg-[#161616] px-6 py-4 text-lg text-white placeholder:text-[#86868b] focus:border-white/60 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!password || status === "loading"}
              className="rounded-full bg-white px-6 py-4 text-lg font-medium text-black transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === "loading" ? "Checking…" : "Unlock"}
            </button>
            <p
              id="case-study-password-error"
              role="alert"
              className={`min-h-6 text-base text-[#ff6b6b] ${status === "error" ? "" : "invisible"}`}
            >
              Incorrect password. Please try again.
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}

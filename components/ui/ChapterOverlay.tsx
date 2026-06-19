"use client";

import { type ReactNode } from "react";
import { useInView } from "@/lib/useInView";
import type { ChapterCopy } from "@/content/site-content";

interface ChapterOverlayProps {
  copy: ChapterCopy;
  children?: ReactNode;
  tone?: "light" | "dark";
}

/** Typographic overlay block for a chapter: eyebrow, title, body, bullets. */
export function ChapterOverlay({ copy, children, tone = "light" }: ChapterOverlayProps) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const base = tone === "light" ? "text-white" : "text-stellar-night";

  return (
    <div
      ref={ref}
      className={`chapter-overlay ${base} transition-all duration-700 ease-out ${
        inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
    >
      <p className="mb-3 font-display text-sm uppercase tracking-[0.3em] text-stellar-sun">
        {copy.eyebrow}
      </p>
      <h2 className="text-shadow-soft font-display text-4xl font-bold leading-[1.05] md:text-6xl">
        {copy.title}
      </h2>
      <p className="mt-5 max-w-md text-base text-white/85 md:text-lg">
        {copy.body}
      </p>
      {copy.bullets && (
        <ul className="mt-6 space-y-2">
          {copy.bullets.map((b) => (
            <li key={b} className="flex items-center gap-3 text-white/90">
              <span className="h-1.5 w-1.5 rounded-full bg-stellar-sun" />
              {b}
            </li>
          ))}
        </ul>
      )}
      {children && <div className="mt-8">{children}</div>}
    </div>
  );
}

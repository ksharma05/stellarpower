"use client";

import Image from "next/image";
import { useTimelineSample } from "@/lib/useScrollProgress";
import { chapterRanges } from "@/lib/scroll-timeline";

const chapterImages: Record<string, string> = {
  hero: "/images/chapters/hero.webp",
  problem: "/images/chapters/problem.webp",
  solution: "/images/chapters/solution.webp",
  services: "/images/chapters/services.webp",
  packages: "/images/chapters/packages.webp",
  proof: "/images/chapters/proof.webp",
  contact: "/images/chapters/contact.webp",
};

/**
 * 2D cinematic art layer behind the 3D canvas. Crossfades between chapter
 * backgrounds based on the active chapter, carrying the mood/grade.
 */
export function ChapterBackground() {
  const sample = useTimelineSample();
  const active = sample.activeChapter;

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      {chapterRanges.map((c, i) => {
        const distance = Math.abs(i - active);
        const opacity = distance === 0 ? 1 : distance === 1 ? 0.25 : 0;
        return (
          <div
            key={c.id}
            className="absolute inset-0 transition-opacity duration-[900ms] ease-out"
            style={{ opacity }}
          >
            <Image
              src={chapterImages[c.id]}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
            {/* legibility wash + vignette: art reads as atmospheric depth,
                keeps the 3D house as the focal subject and text readable */}
            <div className="absolute inset-0 bg-gradient-to-b from-stellar-night/40 via-stellar-night/15 to-stellar-night/65" />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 60% 50%, transparent 30%, rgba(11,16,32,0.55) 100%)",
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

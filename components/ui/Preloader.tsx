"use client";

import { useEffect, useState } from "react";
import { useScrollStore } from "@/lib/scroll-store";
import { brand } from "@/content/site-content";

const heroImages = [
  "/images/chapters/hero.webp",
  "/images/chapters/problem.webp",
  "/images/chapters/solution.webp",
];

/** Preloads key chapter art, shows progress, then reveals the scene. */
export function Preloader() {
  const setReady = useScrollStore((s) => s.setReady);
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let loaded = 0;
    let cancelled = false;
    const total = heroImages.length;

    const done = () => {
      loaded += 1;
      if (cancelled) return;
      setProgress(Math.round((loaded / total) * 100));
      if (loaded >= total) finish();
    };

    const finish = () => {
      setReady(true);
      setTimeout(() => !cancelled && setHidden(true), 650);
    };

    heroImages.forEach((src) => {
      const img = new Image();
      img.onload = done;
      img.onerror = done;
      img.src = src;
    });

    // safety timeout so the experience never hard-blocks on missing art
    const t = setTimeout(finish, 2500);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [setReady]);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-stellar-night transition-opacity duration-700 ${
        progress >= 100 ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="mb-6 font-display text-2xl font-semibold tracking-tight text-white">
        {brand.name}
      </div>
      <div className="h-px w-48 overflow-hidden bg-white/15">
        <div
          className="h-full bg-stellar-sun transition-[width] duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-3 font-display text-xs uppercase tracking-[0.3em] text-white/50">
        Loading {progress}%
      </div>
    </div>
  );
}

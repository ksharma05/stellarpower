"use client";

import { useEffect, useState } from "react";
import { useScrollStore } from "./scroll-store";
import { sampleTimeline, type TimelineSample } from "./scroll-timeline";

/** Subscribe to scroll progress and get the derived timeline sample (for DOM). */
export function useTimelineSample(): TimelineSample {
  const progress = useScrollStore((s) => s.progress);
  const [sample, setSample] = useState<TimelineSample>(() =>
    sampleTimeline(0)
  );

  useEffect(() => {
    setSample(sampleTimeline(progress));
  }, [progress]);

  return sample;
}

/** Detect prefers-reduced-motion (client only). */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

/** Lightweight WebGL capability check. */
export function detectWebGL(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

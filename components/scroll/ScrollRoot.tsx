"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useScrollStore } from "@/lib/scroll-store";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollRootProps {
  children: ReactNode;
  /** When true, skip Lenis and use native scroll (reduced motion / 2D mode). */
  reduced: boolean;
}

function computeProgress(): number {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (max <= 0) return 0;
  return Math.min(1, Math.max(0, window.scrollY / max));
}

/**
 * Sets up smooth scroll (Lenis) + GSAP ScrollTrigger and publishes a single
 * normalized progress value to the scroll store. The pinned canvas and DOM
 * overlays both read from that store.
 */
export function ScrollRoot({ children, reduced }: ScrollRootProps) {
  const setProgress = useScrollStore((s) => s.setProgress);

  useEffect(() => {
    if (reduced) {
      const onScroll = () => setProgress(computeProgress());
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });

    lenis.on("scroll", () => {
      setProgress(computeProgress());
      ScrollTrigger.update();
    });

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.refresh();
    setProgress(computeProgress());

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [reduced, setProgress]);

  return <>{children}</>;
}

"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { chapters } from "@/content/site-content";
import {
  usePrefersReducedMotion,
  detectWebGL,
  useTimelineSample,
} from "@/lib/useScrollProgress";
import { track } from "@/lib/analytics";
import { ScrollRoot } from "@/components/scroll/ScrollRoot";
import { Chapter } from "@/components/scroll/Chapter";
import { ChapterOverlay } from "@/components/ui/ChapterOverlay";
import { ChapterBackground } from "@/components/canvas/ChapterBackground";
import { Nav } from "@/components/ui/Nav";
import { Preloader } from "@/components/ui/Preloader";
import { ProgressIndicator } from "@/components/ui/ProgressIndicator";
import { ServicesGrid } from "@/components/ui/ServicesGrid";
import { PackageComparison } from "@/components/ui/PackageComparison";
import { StatCounter } from "@/components/ui/StatCounter";
import { Testimonials } from "@/components/ui/Testimonials";
import { TrustBadges } from "@/components/ui/TrustBadges";
import { ContactForm } from "@/components/ui/ContactForm";
import { StaticHero } from "@/components/fallback/StaticHero";

const CanvasLayer = dynamic(
  () => import("@/components/canvas/CanvasLayer").then((m) => m.CanvasLayer),
  { ssr: false }
);

/** Fires a chapter_view analytics event when the active chapter changes. */
function ChapterTracker() {
  const sample = useTimelineSample();
  useEffect(() => {
    track("chapter_view", { chapter: chapters[sample.activeChapter]?.id ?? "" });
  }, [sample.activeChapter]);
  return null;
}

export function Experience() {
  const reducedMotion = usePrefersReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    setMounted(true);
    setWebgl(detectWebGL());
  }, []);

  // SSR / first paint: render static so there is meaningful content immediately.
  if (!mounted) {
    return <StaticHero />;
  }

  const reduced = reducedMotion || !webgl;
  if (reduced) {
    return <StaticHero />;
  }

  return (
    <>
      <Preloader />
      <Nav />
      <ProgressIndicator />
      <ChapterBackground />
      <CanvasLayer />
      <ChapterTracker />

      <ScrollRoot reduced={false}>
        <div className="relative z-10">
          {chapters.map((c) => {
            const wide =
              c.id === "services" ||
              c.id === "packages" ||
              c.id === "proof" ||
              c.id === "contact";
            const align = wide ? "center" : "left";
            const vh =
              c.id === "services" || c.id === "packages"
                ? 2.0
                : c.id === "proof" || c.id === "contact"
                ? 1.8
                : 1.5;
            return (
              <Chapter key={c.id} id={c.id} vh={vh} align={align} wide={wide}>
                <ChapterOverlay copy={c}>
                  {c.id === "services" && <ServicesGrid />}
                  {c.id === "packages" && <PackageComparison />}
                  {c.id === "proof" && (
                    <div className="space-y-10">
                      <StatCounter />
                      <Testimonials />
                      <TrustBadges />
                    </div>
                  )}
                  {c.id === "contact" && <ContactForm />}
                </ChapterOverlay>
              </Chapter>
            );
          })}
        </div>
      </ScrollRoot>
    </>
  );
}

"use client";

import Image from "next/image";
import { chapters } from "@/content/site-content";
import { Nav } from "@/components/ui/Nav";
import { ServicesGrid } from "@/components/ui/ServicesGrid";
import { PackageComparison } from "@/components/ui/PackageComparison";
import { StatCounter } from "@/components/ui/StatCounter";
import { Testimonials } from "@/components/ui/Testimonials";
import { TrustBadges } from "@/components/ui/TrustBadges";
import { ContactForm } from "@/components/ui/ContactForm";

const art: Record<string, string> = {
  hero: "/images/fallback-hero.webp",
  problem: "/images/chapters/problem.webp",
  solution: "/images/chapters/solution.webp",
  services: "/images/chapters/services.webp",
  packages: "/images/chapters/packages.webp",
  proof: "/images/chapters/proof.webp",
  contact: "/images/chapters/contact.webp",
};

/**
 * 2D-only fallback for reduced-motion or no-WebGL. First-class experience:
 * stacked chapters with cinematic art, full content, native scroll.
 */
export function StaticHero() {
  return (
    <main className="relative">
      <Nav />
      {chapters.map((c) => (
        <section
          key={c.id}
          id={c.id}
          className="relative flex min-h-[90vh] items-center px-6 py-24 md:px-16"
        >
          <Image
            src={art[c.id]}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            priority={c.id === "hero"}
          />
          <div className="absolute inset-0 bg-stellar-night/65" />
          <div className="relative z-10 mx-auto w-full max-w-5xl">
            <p className="mb-3 font-display text-sm uppercase tracking-[0.3em] text-stellar-sun">
              {c.eyebrow}
            </p>
            <h2 className="max-w-2xl font-display text-4xl font-bold leading-[1.05] text-white md:text-6xl">
              {c.title}
            </h2>
            <p className="mt-5 max-w-xl text-lg text-white/85">{c.body}</p>
            {c.bullets && (
              <ul className="mt-6 space-y-2">
                {c.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-white/90">
                    <span className="h-1.5 w-1.5 rounded-full bg-stellar-sun" />
                    {b}
                  </li>
                ))}
              </ul>
            )}

            {c.id === "services" && (
              <div className="mt-10">
                <ServicesGrid />
              </div>
            )}
            {c.id === "packages" && (
              <div className="mt-10">
                <PackageComparison />
              </div>
            )}
            {c.id === "proof" && (
              <div className="mt-10 space-y-10">
                <StatCounter />
                <Testimonials />
                <TrustBadges />
              </div>
            )}
            {c.id === "contact" && (
              <div className="mt-10 max-w-2xl">
                <ContactForm />
              </div>
            )}
          </div>
        </section>
      ))}
    </main>
  );
}

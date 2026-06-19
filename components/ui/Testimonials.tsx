"use client";

import { testimonials } from "@/content/site-content";
import { useInView } from "@/lib/useInView";

export function Testimonials() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 gap-4 transition-all duration-700 md:grid-cols-3 ${
        inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
    >
      {testimonials.map((t) => (
        <figure
          key={t.id}
          className="card border border-white/10 bg-stellar-night/60 p-5 backdrop-blur-md"
        >
          <blockquote className="text-sm text-white/85">&ldquo;{t.quote}&rdquo;</blockquote>
          <figcaption className="mt-4 text-sm font-semibold text-stellar-sun">
            {t.name}
            <span className="ml-2 font-normal text-white/50">{t.location}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

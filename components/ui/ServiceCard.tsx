"use client";

import { useInView } from "@/lib/useInView";
import type { ServiceItem } from "@/content/site-content";
import { ServiceIcon } from "./ServiceIcon";

/** A single service card (daisyUI card styling). */
export function ServiceCard({ service, delay = 0 }: { service: ServiceItem; delay?: number }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`card border border-white/10 bg-stellar-night/60 backdrop-blur-md transition-all duration-700 ${
        inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
    >
      <div className="card-body gap-3 p-5">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-stellar-sun/15 text-stellar-sun">
          <ServiceIcon name={service.icon} className="h-6 w-6" />
        </div>
        <h3 className="card-title font-display text-lg text-white">
          {service.title}
        </h3>
        <p className="text-sm text-white/75">{service.description}</p>
      </div>
    </div>
  );
}

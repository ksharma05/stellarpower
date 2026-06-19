"use client";

import { services } from "@/content/site-content";
import { ServiceCard } from "./ServiceCard";

export function ServicesGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {services.map((s, i) => (
        <ServiceCard key={s.id} service={s} delay={i * 90} />
      ))}
    </div>
  );
}

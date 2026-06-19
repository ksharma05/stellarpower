"use client";

import { packages } from "@/content/site-content";
import { useInView } from "@/lib/useInView";
import { track } from "@/lib/analytics";

/** Package tier cards + feature comparison (Phase 3). */
export function PackageComparison() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);

  return (
    <div
      ref={ref}
      className={`grid w-full grid-cols-1 gap-4 transition-all duration-700 md:grid-cols-3 ${
        inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
    >
      {packages.map((p) => (
        <div
          key={p.id}
          onMouseEnter={() => track("package_select", { tier: p.id })}
          className={`card border bg-stellar-night/70 backdrop-blur-md transition-transform hover:-translate-y-1 ${
            p.highlight
              ? "border-stellar-sun shadow-[0_0_40px_-12px] shadow-stellar-sun/50"
              : "border-white/10"
          }`}
        >
          <div className="card-body gap-3 p-5">
            {p.highlight && (
              <span className="badge border-none bg-stellar-sun text-stellar-night">
                Most popular
              </span>
            )}
            <h3 className="font-display text-2xl font-bold text-white">{p.name}</h3>
            <p className="text-sm text-white/60">{p.tagline}</p>
            <p className="font-display text-lg text-stellar-sun">{p.priceFrom}</p>
            <div className="text-xs uppercase tracking-wider text-white/50">
              {p.panelCount} panels{p.hasBattery ? " + battery" : ""}
            </div>
            <ul className="mt-2 space-y-2">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-white/85">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-stellar-sun" />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className={`btn btn-sm mt-3 border-none ${
                p.highlight
                  ? "bg-stellar-sun text-stellar-night hover:bg-stellar-dawn"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              Choose {p.name}
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

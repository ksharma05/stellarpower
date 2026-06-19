"use client";

import { brand } from "@/content/site-content";

/** Fixed top navigation: logo + jump-to-quote CTA. */
export function Nav() {
  return (
    <nav className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-5 md:px-12">
      <a href="#hero" className="flex items-center gap-2 text-white">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-stellar-sun text-stellar-night">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 2l2.4 5.6L20 8l-4 4 1 6-5-2.8L7 18l1-6-4-4 5.6-.4L12 2z"
            />
          </svg>
        </span>
        <span className="font-display text-lg font-semibold tracking-tight">
          {brand.name}
        </span>
      </a>
      <a
        href="#contact"
        className="btn btn-sm border-none bg-stellar-sun text-stellar-night hover:bg-stellar-dawn md:btn-md"
      >
        Get a quote
      </a>
    </nav>
  );
}

"use client";

/**
 * Generic certification / trust badges (Phase 4). Placeholder SVGs — replace
 * with client-supplied accreditation marks (MCS, NICEIC, etc.).
 */
const badges = ["Certified Installers", "10-Year Warranty", "MCS Approved", "Insurance Backed"];

export function TrustBadges() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {badges.map((b) => (
        <div
          key={b}
          className="flex items-center gap-2 rounded-full border border-white/15 bg-stellar-night/50 px-4 py-2 text-xs text-white/80 backdrop-blur-md"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-stellar-sun" aria-hidden="true">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 3l7 3v5c0 4.4-3 8.3-7 9-4-0.7-7-4.6-7-9V6l7-3zM9 12l2 2 4-4"
            />
          </svg>
          {b}
        </div>
      ))}
    </div>
  );
}

"use client";

/**
 * Thin analytics wrapper. No-ops unless a provider (Plausible / GA4) is present.
 * Phase 5 events: chapter_view, package_select, form_start, form_submit.
 */
type EventName =
  | "chapter_view"
  | "package_select"
  | "form_start"
  | "form_submit";

type EventProps = Record<string, string | number | boolean>;

export function track(event: EventName, props: EventProps = {}): void {
  if (typeof window === "undefined") return;
  const w = window as typeof window & {
    plausible?: (e: string, opts?: { props: EventProps }) => void;
    gtag?: (...args: unknown[]) => void;
  };
  if (typeof w.plausible === "function") {
    w.plausible(event, { props });
  }
  if (typeof w.gtag === "function") {
    w.gtag("event", event, props);
  }
  if (process.env.NODE_ENV === "development") {
    // eslint-disable-next-line no-console
    console.debug(`[analytics] ${event}`, props);
  }
}

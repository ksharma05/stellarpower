"use client";

import type { ServiceItem } from "@/content/site-content";

type IconName = ServiceItem["icon"];

const paths: Record<IconName, React.ReactNode> = {
  install: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 13l9-9 9 9M5 11v8h14v-8M9 19v-4h6v4"
    />
  ),
  maintenance: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M14.7 6.3a4 4 0 00-5.4 5.4l-6 6 2 2 6-6a4 4 0 005.4-5.4l-2.3 2.3-2-2 2.3-2.3z"
    />
  ),
  battery: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 8h13v8H4zM17 11h3v2h-3M9 9l-2 4h3l-2 4"
    />
  ),
  monitoring: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 12a9 9 0 1118 0M7 12a5 5 0 0110 0M12 12l3-2"
    />
  ),
};

export function ServiceIcon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

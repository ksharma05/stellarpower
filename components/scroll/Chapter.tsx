"use client";

import { type ReactNode } from "react";

interface ChapterProps {
  id: string;
  /** Multiplier of viewport height — controls scroll length / pacing. */
  vh?: number;
  align?: "left" | "center" | "right";
  /** Use a wide container for content-heavy chapters (services, packages). */
  wide?: boolean;
  children: ReactNode;
}

const alignMap = {
  left: "items-center justify-start text-left",
  center: "items-center justify-center text-center",
  right: "items-center justify-end text-right",
};

/**
 * A scroll section. Its height drives scroll length; the inner content is
 * sticky so overlays stay centered in the viewport while the section scrolls.
 */
export function Chapter({
  id,
  vh = 1.6,
  align = "left",
  wide = false,
  children,
}: ChapterProps) {
  return (
    <section
      id={id}
      data-chapter={id}
      className="relative w-full"
      style={{ height: `${vh * 100}vh` }}
    >
      <div className="sticky top-0 flex h-[100dvh] w-full px-6 md:px-16">
        <div className={`flex h-full w-full ${alignMap[align]}`}>
          <div className={wide ? "w-full max-w-5xl" : "max-w-xl"}>{children}</div>
        </div>
      </div>
    </section>
  );
}

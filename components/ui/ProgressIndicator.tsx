"use client";

import { useTimelineSample } from "@/lib/useScrollProgress";
import { TOTAL_CHAPTERS } from "@/lib/scroll-timeline";

const pad = (n: number) => n.toString().padStart(2, "0");

/** Fixed "01 / 07" chapter progress indicator. */
export function ProgressIndicator() {
  const sample = useTimelineSample();
  const current = sample.activeChapter + 1;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2 font-display text-sm text-white/80">
      <span className="text-stellar-sun">{pad(current)}</span>
      <span className="h-px w-8 bg-white/30" />
      <span>{pad(TOTAL_CHAPTERS)}</span>
    </div>
  );
}

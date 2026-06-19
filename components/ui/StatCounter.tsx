"use client";

import { useEffect, useState } from "react";
import { useInView } from "@/lib/useInView";
import { stats, type StatItem } from "@/content/site-content";

function useCountUp(target: number, run: boolean, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run, duration]);
  return value;
}

function Stat({ stat, run }: { stat: StatItem; run: boolean }) {
  const value = useCountUp(stat.value, run);
  const display =
    stat.value >= 1000 ? value.toLocaleString() : value.toString();
  return (
    <div className="text-center">
      <div className="font-display text-4xl font-bold text-stellar-sun md:text-5xl">
        {display}
        {stat.suffix}
      </div>
      <div className="mt-1 text-sm text-white/70">{stat.label}</div>
    </div>
  );
}

export function StatCounter() {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  return (
    <div ref={ref} className="grid grid-cols-2 gap-6 md:grid-cols-4">
      {stats.map((s) => (
        <Stat key={s.id} stat={s} run={inView} />
      ))}
    </div>
  );
}

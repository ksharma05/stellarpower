/**
 * Single source of truth for scroll keyframes.
 * Both the R3F scene and DOM overlays read derived values from sampleTimeline().
 * Parallel agents append keyframe tracks here; they do not restructure existing ones.
 */

export type Vec3 = [number, number, number];

export interface Keyframe<T> {
  at: number; // normalized scroll 0..1
  value: T;
}

/** Chapter scroll ranges (normalized 0..1), matching the narrative table. */
export const chapterRanges: { id: string; start: number; end: number }[] = [
  { id: "hero", start: 0.0, end: 0.12 },
  { id: "problem", start: 0.12, end: 0.25 },
  { id: "solution", start: 0.25, end: 0.4 },
  { id: "services", start: 0.4, end: 0.58 },
  { id: "packages", start: 0.58, end: 0.72 },
  { id: "proof", start: 0.72, end: 0.85 },
  { id: "contact", start: 0.85, end: 1.0 },
];

export const TOTAL_CHAPTERS = chapterRanges.length;

export interface SkyState {
  top: Vec3; // rgb 0..1
  bottom: Vec3;
  sun: Vec3;
}

const cameraTrack: Keyframe<{ position: Vec3; lookAt: Vec3 }>[] = [
  { at: 0.0, value: { position: [9, 4.5, 13], lookAt: [0, 2.2, 0] } }, // hero wide
  { at: 0.12, value: { position: [7, 3.6, 10], lookAt: [0, 2.2, 0] } }, // problem push
  { at: 0.25, value: { position: [5.5, 5.2, 8], lookAt: [0, 3.0, 0] } }, // solution rise to roof
  { at: 0.4, value: { position: [6.5, 3.2, 7.5], lookAt: [1.2, 1.6, 0] } }, // services side
  { at: 0.58, value: { position: [0, 6.5, 11], lookAt: [0, 2.6, 0] } }, // packages front
  { at: 0.72, value: { position: [-2, 7.5, 14], lookAt: [0, 2.0, 0] } }, // proof pull back
  { at: 0.85, value: { position: [4, 3.4, 9], lookAt: [0, 2.2, 0] } }, // contact settle
  { at: 1.0, value: { position: [3.4, 3.0, 8.2], lookAt: [0, 2.2, 0] } },
];

// rgb values normalized 0..1
const skyTrack: Keyframe<SkyState>[] = [
  {
    at: 0.0,
    value: { top: [0.16, 0.18, 0.36], bottom: [1.0, 0.54, 0.24], sun: [1.0, 0.7, 0.36] },
  }, // dawn
  {
    at: 0.18,
    value: { top: [0.3, 0.32, 0.38], bottom: [0.55, 0.57, 0.62], sun: [0.6, 0.62, 0.66] },
  }, // overcast / problem
  {
    at: 0.34,
    value: { top: [0.2, 0.45, 0.85], bottom: [0.65, 0.85, 1.0], sun: [1.0, 0.95, 0.7] },
  }, // bright / solution
  {
    at: 0.65,
    value: { top: [0.18, 0.4, 0.78], bottom: [0.6, 0.8, 0.98], sun: [1.0, 0.92, 0.7] },
  }, // packages clear
  {
    at: 0.85,
    value: { top: [0.22, 0.2, 0.4], bottom: [1.0, 0.62, 0.32], sun: [1.0, 0.74, 0.4] },
  }, // golden hour / contact
  {
    at: 1.0,
    value: { top: [0.18, 0.16, 0.34], bottom: [1.0, 0.58, 0.3], sun: [1.0, 0.72, 0.38] },
  },
];

const sunIntensityTrack: Keyframe<number>[] = [
  { at: 0.0, value: 0.45 },
  { at: 0.18, value: 0.12 },
  { at: 0.34, value: 1.3 },
  { at: 0.65, value: 1.15 },
  { at: 0.85, value: 0.9 },
  { at: 1.0, value: 0.85 },
];

const fogTrack: Keyframe<number>[] = [
  { at: 0.0, value: 0.02 },
  { at: 0.18, value: 0.08 },
  { at: 0.34, value: 0.012 },
  { at: 1.0, value: 0.02 },
];

const panelCountTrack: Keyframe<number>[] = [
  { at: 0.0, value: 0 },
  { at: 0.27, value: 0 },
  { at: 0.38, value: 8 }, // solution reveals 8
  { at: 0.58, value: 8 },
  { at: 0.63, value: 16 }, // standard tier
  { at: 0.68, value: 24 }, // premium tier
  { at: 1.0, value: 24 },
];

const batteryVisibleTrack: Keyframe<number>[] = [
  { at: 0.0, value: 0 },
  { at: 0.66, value: 0 },
  { at: 0.69, value: 1 }, // premium tier shows battery
  { at: 1.0, value: 1 },
];

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpVec3(a: Vec3, b: Vec3, t: number): Vec3 {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

function sampleNumber(track: Keyframe<number>[], p: number): number {
  const x = clamp01(p);
  if (x <= track[0].at) return track[0].value;
  const last = track[track.length - 1];
  if (x >= last.at) return last.value;
  for (let i = 0; i < track.length - 1; i++) {
    const a = track[i];
    const b = track[i + 1];
    if (x >= a.at && x <= b.at) {
      const t = (x - a.at) / (b.at - a.at);
      return lerp(a.value, b.value, t);
    }
  }
  return last.value;
}

function sampleVec3(track: Keyframe<Vec3>[], p: number): Vec3 {
  const x = clamp01(p);
  if (x <= track[0].at) return track[0].value;
  const last = track[track.length - 1];
  if (x >= last.at) return last.value;
  for (let i = 0; i < track.length - 1; i++) {
    const a = track[i];
    const b = track[i + 1];
    if (x >= a.at && x <= b.at) {
      const t = (x - a.at) / (b.at - a.at);
      return lerpVec3(a.value, b.value, t);
    }
  }
  return last.value;
}

export interface TimelineSample {
  cameraPosition: Vec3;
  cameraLookAt: Vec3;
  sky: SkyState;
  sunIntensity: number;
  fogDensity: number;
  panelCount: number;
  batteryVisible: number; // 0..1 fade
  activeChapter: number;
  chapterLocalProgress: number;
}

/** Index of the chapter whose range contains p, plus local 0..1 progress inside it. */
export function chapterAt(p: number): { index: number; local: number } {
  const x = clamp01(p);
  for (let i = 0; i < chapterRanges.length; i++) {
    const r = chapterRanges[i];
    if (x >= r.start && x < r.end) {
      return { index: i, local: (x - r.start) / (r.end - r.start) };
    }
  }
  return { index: chapterRanges.length - 1, local: 1 };
}

export function sampleTimeline(progress: number): TimelineSample {
  const p = clamp01(progress);
  const cam = (() => {
    const x = p;
    if (x <= cameraTrack[0].at)
      return cameraTrack[0].value;
    const last = cameraTrack[cameraTrack.length - 1];
    if (x >= last.at) return last.value;
    for (let i = 0; i < cameraTrack.length - 1; i++) {
      const a = cameraTrack[i];
      const b = cameraTrack[i + 1];
      if (x >= a.at && x <= b.at) {
        const t = (x - a.at) / (b.at - a.at);
        // ease in-out for cinematic weight
        const e = t * t * (3 - 2 * t);
        return {
          position: lerpVec3(a.value.position, b.value.position, e),
          lookAt: lerpVec3(a.value.lookAt, b.value.lookAt, e),
        };
      }
    }
    return last.value;
  })();

  const skyA = (() => {
    const x = p;
    if (x <= skyTrack[0].at) return skyTrack[0].value;
    const last = skyTrack[skyTrack.length - 1];
    if (x >= last.at) return last.value;
    for (let i = 0; i < skyTrack.length - 1; i++) {
      const a = skyTrack[i];
      const b = skyTrack[i + 1];
      if (x >= a.at && x <= b.at) {
        const t = (x - a.at) / (b.at - a.at);
        return {
          top: lerpVec3(a.value.top, b.value.top, t),
          bottom: lerpVec3(a.value.bottom, b.value.bottom, t),
          sun: lerpVec3(a.value.sun, b.value.sun, t),
        };
      }
    }
    return last.value;
  })();

  const ch = chapterAt(p);

  return {
    cameraPosition: cam.position,
    cameraLookAt: cam.lookAt,
    sky: skyA,
    sunIntensity: sampleNumber(sunIntensityTrack, p),
    fogDensity: sampleNumber(fogTrack, p),
    panelCount: sampleNumber(panelCountTrack, p),
    batteryVisible: sampleNumber(batteryVisibleTrack, p),
    activeChapter: ch.index,
    chapterLocalProgress: ch.local,
  };
}

// re-export for consumers that only need the vec sampler
export { sampleVec3, clamp01, lerp };

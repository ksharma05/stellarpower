"use client";

import { create } from "zustand";

interface ScrollState {
  /** Normalized scroll progress 0..1 across the whole experience. */
  progress: number;
  /** True once preloader is done and the scene is revealed. */
  ready: boolean;
  /** True when running in 2D-only mode (no WebGL / reduced motion). */
  reducedMode: boolean;
  setProgress: (p: number) => void;
  setReady: (r: boolean) => void;
  setReducedMode: (m: boolean) => void;
}

export const useScrollStore = create<ScrollState>((set) => ({
  progress: 0,
  ready: false,
  reducedMode: false,
  setProgress: (p) => set({ progress: p }),
  setReady: (r) => set({ ready: r }),
  setReducedMode: (m) => set({ reducedMode: m }),
}));

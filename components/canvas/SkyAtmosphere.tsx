"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useScrollStore } from "@/lib/scroll-store";
import { sampleTimeline } from "@/lib/scroll-timeline";

/**
 * Scroll-driven lighting. The visible "sky" is the 2D cinematic chapter art
 * behind the transparent canvas (see ChapterBackground); here we only drive
 * the lights so the procedural house stays color-coherent with that art.
 */
export function SkyAtmosphere() {
  const dirRef = useRef<THREE.DirectionalLight>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const hemiRef = useRef<THREE.HemisphereLight>(null);

  useFrame(() => {
    const p = useScrollStore.getState().progress;
    const s = sampleTimeline(p);
    const sunY = 4 + s.sunIntensity * 9;

    if (dirRef.current) {
      dirRef.current.intensity = 0.6 + s.sunIntensity;
      dirRef.current.position.set(-10, sunY, -6);
      dirRef.current.color.setRGB(s.sky.sun[0], s.sky.sun[1], s.sky.sun[2]);
    }
    if (ambientRef.current) {
      ambientRef.current.intensity = 0.35 + s.sunIntensity * 0.35;
      ambientRef.current.color.setRGB(
        0.6 + s.sky.top[0] * 0.4,
        0.6 + s.sky.top[1] * 0.4,
        0.6 + s.sky.top[2] * 0.4
      );
    }
    if (hemiRef.current) {
      hemiRef.current.color.setRGB(s.sky.bottom[0], s.sky.bottom[1], s.sky.bottom[2]);
    }
  });

  return (
    <group>
      <ambientLight ref={ambientRef} intensity={0.5} />
      <directionalLight
        ref={dirRef}
        position={[-10, 10, -6]}
        intensity={1.0}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-far={50}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
      />
      <hemisphereLight ref={hemiRef} args={["#bcd4ff", "#20283f", 0.5]} />
    </group>
  );
}

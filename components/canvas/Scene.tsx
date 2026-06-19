"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useScrollStore } from "@/lib/scroll-store";
import { sampleTimeline } from "@/lib/scroll-timeline";
import { SkyAtmosphere } from "./SkyAtmosphere";
import { ProceduralHouse } from "./ProceduralHouse";
import { SolarPanelGrid } from "./SolarPanelGrid";
import { EnergyParticles } from "./EnergyParticles";
import { ServiceProps } from "./ServiceProps";
import { PremiumBattery } from "./PremiumBattery";
import { NeighborhoodBackdrop } from "./NeighborhoodBackdrop";
import { ScrollCamera } from "./ScrollCamera";

function ScrollFog() {
  const fogRef = useRef<THREE.FogExp2>(null);
  useFrame(() => {
    const p = useScrollStore.getState().progress;
    const s = sampleTimeline(p);
    if (fogRef.current) fogRef.current.density = s.fogDensity;
  });
  return <fogExp2 ref={fogRef} attach="fog" args={["#aeb9d0", 0.02]} />;
}

/** In-canvas scene graph. Mounted inside <Canvas> by CanvasLayer. */
export function Scene() {
  return (
    <>
      <ScrollFog />
      <SkyAtmosphere />
      <ScrollCamera />

      {/* shadow-catcher ground: transparent so the 2D art landscape shows
          through, but the house still casts a grounded shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <shadowMaterial transparent opacity={0.32} />
      </mesh>

      <ProceduralHouse houseMode="procedural" />
      <SolarPanelGrid />
      <EnergyParticles />
      <ServiceProps />
      <PremiumBattery />
      <NeighborhoodBackdrop />
    </>
  );
}

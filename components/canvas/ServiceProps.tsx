"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useScrollStore } from "@/lib/scroll-store";
import { chapterAt } from "@/lib/scroll-timeline";

/**
 * Geometric service props (inverter, battery, meter) beside the house.
 * Fade/scale in during the Services chapter (index 3). Battery also persists
 * into the Premium package tier via the timeline batteryVisible track.
 */
export function ServiceProps() {
  const groupRef = useRef<THREE.Group>(null);
  const reveal = useRef(0);

  useFrame((_, delta) => {
    const p = useScrollStore.getState().progress;
    const { index } = chapterAt(p);
    const want = index === 3 ? 1 : 0;
    reveal.current += (want - reveal.current) * Math.min(1, delta * 4);
    if (groupRef.current) {
      groupRef.current.scale.setScalar(0.0001 + reveal.current);
      groupRef.current.visible = reveal.current > 0.02;
    }
  });

  return (
    <group ref={groupRef} position={[-4.4, 0, 1.6]}>
      {/* inverter slab on wall */}
      <mesh position={[0, 1.4, 0]} castShadow>
        <boxGeometry args={[0.5, 0.8, 0.18]} />
        <meshStandardMaterial color="#dfe5ef" roughness={0.5} metalness={0.2} />
      </mesh>
      {/* battery box */}
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[0.7, 1.0, 0.3]} />
        <meshStandardMaterial color="#2b3346" roughness={0.4} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.7, 0.16]}>
        <boxGeometry args={[0.4, 0.12, 0.02]} />
        <meshBasicMaterial color="#4ade80" toneMapped={false} />
      </mesh>
      {/* meter cube */}
      <mesh position={[0.7, 1.2, 0]} castShadow>
        <boxGeometry args={[0.3, 0.4, 0.16]} />
        <meshStandardMaterial color="#f4f6fb" roughness={0.6} />
      </mesh>
      <mesh position={[0.7, 1.25, 0.09]}>
        <boxGeometry args={[0.18, 0.12, 0.02]} />
        <meshBasicMaterial color="#3da5ff" toneMapped={false} />
      </mesh>
    </group>
  );
}

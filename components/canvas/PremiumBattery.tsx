"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useScrollStore } from "@/lib/scroll-store";
import { sampleTimeline } from "@/lib/scroll-timeline";

/** Home battery that appears on the Premium package tier (batteryVisible track). */
export function PremiumBattery() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    const p = useScrollStore.getState().progress;
    const v = sampleTimeline(p).batteryVisible;
    if (groupRef.current) {
      groupRef.current.scale.setScalar(0.0001 + v);
      groupRef.current.position.y = -1 + v;
      groupRef.current.visible = v > 0.02;
    }
  });

  return (
    <group ref={groupRef} position={[3.0, 0, 2.4]}>
      <mesh position={[0, 0.8, 0]} castShadow>
        <boxGeometry args={[1.0, 1.6, 0.4]} />
        <meshStandardMaterial color="#1b2740" roughness={0.35} metalness={0.4} />
      </mesh>
      <mesh position={[0, 1.1, 0.21]}>
        <boxGeometry args={[0.6, 0.5, 0.02]} />
        <meshBasicMaterial color="#4ade80" toneMapped={false} />
      </mesh>
    </group>
  );
}

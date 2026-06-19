"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useScrollStore } from "@/lib/scroll-store";
import { chapterAt } from "@/lib/scroll-timeline";

const houses: { x: number; z: number; s: number }[] = [
  { x: -12, z: -8, s: 1.1 },
  { x: -8, z: -12, s: 0.9 },
  { x: 9, z: -10, s: 1.0 },
  { x: 13, z: -6, s: 1.2 },
  { x: -16, z: -3, s: 0.8 },
  { x: 16, z: -12, s: 1.0 },
];

/** Low-detail repeated houses that fade in for the Proof chapter (index 5). */
export function NeighborhoodBackdrop() {
  const groupRef = useRef<THREE.Group>(null);
  const reveal = useRef(0);

  useFrame((_, delta) => {
    const p = useScrollStore.getState().progress;
    const { index } = chapterAt(p);
    const want = index >= 5 ? 1 : 0.15;
    reveal.current += (want - reveal.current) * Math.min(1, delta * 2.5);
    if (groupRef.current) {
      groupRef.current.traverse((o) => {
        const m = (o as THREE.Mesh).material as
          | THREE.MeshStandardMaterial
          | undefined;
        if (m && "opacity" in m) {
          m.transparent = true;
          m.opacity = reveal.current;
        }
      });
    }
  });

  return (
    <group ref={groupRef}>
      {houses.map((h, i) => (
        <group key={i} position={[h.x, 0, h.z]} scale={h.s}>
          <mesh position={[0, 1, 0]} castShadow receiveShadow>
            <boxGeometry args={[3, 2, 3]} />
            <meshStandardMaterial color="#9fb0cc" roughness={0.9} transparent />
          </mesh>
          <mesh position={[0, 2.2, 0]}>
            <coneGeometry args={[2.4, 1, 4]} />
            <meshStandardMaterial color="#3a4a6a" roughness={0.8} transparent />
          </mesh>
          <mesh position={[0, 2.15, 0]} rotation={[-0.3, 0.785, 0]}>
            <boxGeometry args={[1.6, 0.04, 1.2]} />
            <meshStandardMaterial
              color="#0b1f4d"
              metalness={0.6}
              roughness={0.3}
              transparent
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

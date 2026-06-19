"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useScrollStore } from "@/lib/scroll-store";
import { sampleTimeline } from "@/lib/scroll-timeline";

const COUNT = 60;
const dummy = new THREE.Object3D();

/** Particles flowing from the sun toward the roof — "power being captured". */
export function EnergyParticles() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const seeds = useMemo(
    () =>
      Array.from({ length: COUNT }, () => ({
        offset: Math.random(),
        speed: 0.08 + Math.random() * 0.12,
        spread: (Math.random() - 0.5) * 4,
        spreadZ: (Math.random() - 0.5) * 3,
      })),
    []
  );

  const start = new THREE.Vector3(-12, 11, -16);
  const end = new THREE.Vector3(0, 3.4, 0);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const p = useScrollStore.getState().progress;
    const intensity = sampleTimeline(p).sunIntensity;
    const visible = Math.max(0, Math.min(1, (intensity - 0.4) / 0.9));
    const t = state.clock.elapsedTime;

    for (let i = 0; i < COUNT; i++) {
      const s = seeds[i];
      const phase = (t * s.speed + s.offset) % 1;
      const pos = start.clone().lerp(end, phase);
      pos.x += s.spread * (1 - phase);
      pos.z += s.spreadZ * (1 - phase);
      const scale = visible * (0.06 + Math.sin(phase * Math.PI) * 0.05);
      dummy.position.copy(pos);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.visible = visible > 0.02;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, COUNT]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#ffd166" transparent opacity={0.9} toneMapped={false} />
    </instancedMesh>
  );
}

"use client";

import { useMemoizedPanels } from "./useMemoizedPanels";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useScrollStore } from "@/lib/scroll-store";
import { sampleTimeline } from "@/lib/scroll-timeline";
import { maxPanelPositions } from "@/lib/panel-grid-presets";

const dummy = new THREE.Object3D();

/**
 * Instanced solar panels. Reveals 0 -> 8 -> 16 -> 24 driven by the timeline
 * panelCount track, with a per-instance scale spring for a "deploy" feel.
 */
export function SolarPanelGrid() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const scales = useRef<Float32Array>(
    new Float32Array(maxPanelPositions.length)
  );
  const panels = useMemoizedPanels();

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const p = useScrollStore.getState().progress;
    const target = sampleTimeline(p).panelCount;
    const dt = Math.min(delta, 0.05);

    for (let i = 0; i < panels.length; i++) {
      const visible = i < target ? 1 : 0;
      // smooth toward target scale
      scales.current[i] += (visible - scales.current[i]) * Math.min(1, dt * 6);
      const s = scales.current[i];
      const pos = panels[i].position;
      dummy.position.set(pos[0], pos[1] + (1 - s) * 0.4, pos[2]);
      dummy.rotation.set(panels[i].rotation[0], 0, 0);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, panels.length]}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[0.86, 0.05, 0.58]} />
      <meshStandardMaterial
        color="#0b1f4d"
        roughness={0.25}
        metalness={0.6}
        emissive="#08245e"
        emissiveIntensity={0.18}
      />
    </instancedMesh>
  );
}

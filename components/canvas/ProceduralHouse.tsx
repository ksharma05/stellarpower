"use client";

import { useMemo } from "react";
import * as THREE from "three";

interface ProceduralHouseProps {
  /** Future GLB upgrade hook (Phase 6). Only "procedural" is implemented. */
  houseMode?: "procedural" | "model";
}

/**
 * Stylized modern home built from primitives. The roof is a distinct mesh so
 * SolarPanelGrid can anchor panels to it. Kept lightweight (no textures).
 */
export function ProceduralHouse({ houseMode = "procedural" }: ProceduralHouseProps) {
  const wallMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#eef1f6",
        roughness: 0.85,
        metalness: 0.0,
      }),
    []
  );
  const accentMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#cdd4e0",
        roughness: 0.7,
      }),
    []
  );
  const roofMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#2b3346",
        roughness: 0.6,
        metalness: 0.1,
      }),
    []
  );
  const glassMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#1b2740",
        roughness: 0.15,
        metalness: 0.4,
        emissive: new THREE.Color("#0a1018"),
      }),
    []
  );

  if (houseMode === "model") {
    // Reserved for Phase 6 GLB. Falls through to procedural for now.
  }

  return (
    <group position={[0, 0, 0]}>
      {/* main two-storey block */}
      <mesh material={wallMat} position={[0, 1.4, 0]} castShadow receiveShadow>
        <boxGeometry args={[5, 2.8, 4]} />
      </mesh>

      {/* lower wing */}
      <mesh material={accentMat} position={[3.1, 0.9, 0.4]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 1.8, 3]} />
      </mesh>

      {/* gable roof (separate mesh, panel anchor) */}
      <group position={[0, 2.8, 0]}>
        <mesh
          name="Roof_Plane"
          material={roofMat}
          rotation={[0, 0, 0]}
          position={[0, 0.45, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[5.4, 0.18, 4.4]} />
        </mesh>
      </group>

      {/* flat roof over wing */}
      <mesh material={roofMat} position={[3.1, 1.85, 0.4]} castShadow receiveShadow>
        <boxGeometry args={[2.4, 0.16, 3.2]} />
      </mesh>

      {/* windows */}
      <mesh material={glassMat} position={[-1.2, 1.5, 2.01]}>
        <boxGeometry args={[1.1, 1.3, 0.05]} />
      </mesh>
      <mesh material={glassMat} position={[1.2, 1.5, 2.01]}>
        <boxGeometry args={[1.1, 1.3, 0.05]} />
      </mesh>
      <mesh material={glassMat} position={[0, 0.7, 2.01]}>
        <boxGeometry args={[1.4, 1.0, 0.05]} />
      </mesh>
      <mesh material={glassMat} position={[3.1, 0.9, 1.91]}>
        <boxGeometry args={[1.2, 1.0, 0.05]} />
      </mesh>

      {/* door */}
      <mesh material={accentMat} position={[-1.9, 0.6, 2.01]}>
        <boxGeometry args={[0.8, 1.6, 0.08]} />
      </mesh>
    </group>
  );
}

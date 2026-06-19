"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import * as THREE from "three";
import { Scene } from "./Scene";

/** Fixed full-viewport WebGL layer pinned behind the DOM scroll content. */
export function CanvasLayer() {
  return (
    <div className="fixed inset-0 z-[1] h-[100dvh] w-screen">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
        camera={{ position: [9, 4.5, 13], fov: 42, near: 0.1, far: 200 }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}

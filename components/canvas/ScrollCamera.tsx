"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useScrollStore } from "@/lib/scroll-store";
import { sampleTimeline } from "@/lib/scroll-timeline";

/**
 * Drives the default camera from the scroll timeline. Uses a damped follow so
 * the motion feels weighted (cinematic) rather than 1:1 with the scrollbar.
 */
export function ScrollCamera() {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 2.2, 0));
  const lookAt = useRef(new THREE.Vector3(0, 2.2, 0));

  useFrame((_, delta) => {
    const p = useScrollStore.getState().progress;
    const s = sampleTimeline(p);
    const dt = Math.min(delta, 0.05);
    const k = Math.min(1, dt * 3.2);

    target.current.set(s.cameraPosition[0], s.cameraPosition[1], s.cameraPosition[2]);
    lookAt.current.lerp(
      new THREE.Vector3(s.cameraLookAt[0], s.cameraLookAt[1], s.cameraLookAt[2]),
      k
    );
    camera.position.lerp(target.current, k);
    camera.lookAt(lookAt.current);
  });

  return null;
}

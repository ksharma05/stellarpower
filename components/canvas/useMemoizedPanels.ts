"use client";

import { useMemo } from "react";
import { maxPanelPositions, type Vec3 } from "@/lib/panel-grid-presets";

const ROOF_TOP_Y = 3.42;
const PANEL_TILT = -0.32;

export interface PanelInstance {
  position: Vec3;
  rotation: Vec3;
}

/** Map the preset roof-grid positions onto the procedural house roof top. */
export function useMemoizedPanels(): PanelInstance[] {
  return useMemo(
    () =>
      maxPanelPositions.map((pos) => ({
        position: [pos[0] * 0.92, ROOF_TOP_Y, pos[2] * 0.9] as Vec3,
        rotation: [PANEL_TILT, 0, 0] as Vec3,
      })),
    []
  );
}

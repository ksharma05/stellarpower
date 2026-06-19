/**
 * Solar panel roof layouts. Positions are local offsets on the roof plane
 * consumed by SolarPanelGrid. 8 / 16 / 24 correspond to package tiers.
 */
export type Vec3 = [number, number, number];

export interface PanelLayout {
  count: 8 | 16 | 24;
  positions: Vec3[];
  rotation: Vec3;
}

const PANEL_W = 0.9;
const PANEL_D = 0.62;
const GAP = 0.08;

// Roof slope params (matches ProceduralHouse roof pitch)
const ROOF_Y = 3.05;
const ROOF_TILT = -0.42; // radians, facing camera-ish

function buildGrid(cols: number, rows: number): Vec3[] {
  const positions: Vec3[] = [];
  const totalW = cols * PANEL_W + (cols - 1) * GAP;
  const totalD = rows * PANEL_D + (rows - 1) * GAP;
  const startX = -totalW / 2 + PANEL_W / 2;
  const startZ = -totalD / 2 + PANEL_D / 2;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = startX + c * (PANEL_W + GAP);
      const z = startZ + r * (PANEL_D + GAP);
      // lift along tilt so panels sit on the sloped roof
      const y = ROOF_Y + Math.sin(-ROOF_TILT) * z * 0.0;
      positions.push([x, y, z]);
    }
  }
  return positions;
}

export const panelLayouts: Record<8 | 16 | 24, PanelLayout> = {
  8: { count: 8, positions: buildGrid(4, 2), rotation: [ROOF_TILT, 0, 0] },
  16: { count: 16, positions: buildGrid(4, 4), rotation: [ROOF_TILT, 0, 0] },
  24: { count: 24, positions: buildGrid(6, 4), rotation: [ROOF_TILT, 0, 0] },
};

/** Return the full 24-position superset so instances can fade in progressively. */
export const maxPanelPositions: Vec3[] = panelLayouts[24].positions;

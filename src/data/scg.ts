import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Calculated: the ground is 165.6 × 146.0 m on the map.
const front: PlanSpec = { kind: 'ellipse', radiusX: 83.5, radiusZ: 73.7 }

export const scg: StadiumSpec = {
  id: 'sydney-cricket-ground',
  name: 'Sydney Cricket Ground',
  country: 'Australia',
  note: 'A simplified model. The seat count, the 12,000 seats of the Victor Trumper Stand and the order of the stands are public; the ground is measured on a map, and rows, angles and levels are estimates checked against photos. The roofs, the pillars and balconies of the two old pavilions and the screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/sydney-cricket-ground.md',
  sport: 'cricket',
  field: { length: 156, width: 136 }, // Estimated, the boundary rope about 5 m inside the edge of the ground
  goalLabels: { plusX: 'Paddington End', minusX: 'Randwick End' },
  northTurn: 0.204, // Calculated: the ground points 16° west of north on the map
  southern: true,
  lighting: {
    indoor: null,
    horizontalLux: 1700, // Estimated, borrowed from Michigan Stadium
    fixtureCount: null,
    lights: [ // Estimated. Six towers are confirmed, four stand for them
      { position: [85, 55, 75], weight: 1 },
      { position: [85, 55, -75], weight: 1 },
      { position: [-85, 55, 75], weight: 1 },
      { position: [-85, 55, -75], weight: 1 },
    ],
    note: 'No illuminance was found, so the brightness is borrowed from Michigan Stadium. The six light towers are public, and four lights with estimated positions stand for them.',
  },
  tiers: [
    // One or two levels for each stand. Their ends follow the map, and rows are estimated to reach the confirmed seat counts.
    level(front, 'NorthernLower', 16, 0, { rows: 28, baseHeight: 0.6, rise: 0.28, arc: { from: 0.03, to: 0.262 } }),
    level(front, 'NorthernMiddle', 16, 18, { rows: 8, baseHeight: 10.5, rise: 0.42, arc: { from: 0.03, to: 0.262 }, underside: 'slab' }),
    level(front, 'NorthernUpper', 16, 22, { rows: 23, baseHeight: 16.5, rise: 0.54, arc: { from: 0.03, to: 0.262 }, underside: 'slab' }),
    level(front, 'MembersLower', 5, 0, { rows: 14, baseHeight: 0.6, rise: 0.25, arc: { from: 0.275, to: 0.352 } }),
    level(front, 'MembersUpper', 5, 8, { rows: 9, baseHeight: 6.5, rise: 0.45, arc: { from: 0.275, to: 0.352 }, underside: 'slab' }),
    level(front, 'LadiesLower', 4, 0, { rows: 14, baseHeight: 0.6, rise: 0.25, arc: { from: 0.362, to: 0.425 } }),
    level(front, 'LadiesUpper', 4, 8, { rows: 9, baseHeight: 6.5, rise: 0.45, arc: { from: 0.362, to: 0.425 }, underside: 'slab' }),
    level(front, 'BrewongleLower', 10, 0, { rows: 26, baseHeight: 0.6, rise: 0.27, arc: { from: 0.435, to: 0.578 } }),
    level(front, 'BrewongleUpper', 10, 17, { rows: 20, baseHeight: 10.5, rise: 0.52, arc: { from: 0.435, to: 0.578 }, underside: 'slab' }),
    level(front, 'ChurchillLower', 7, 0, { rows: 26, baseHeight: 0.6, rise: 0.27, arc: { from: 0.588, to: 0.685 } }),
    level(front, 'ChurchillUpper', 7, 17, { rows: 18, baseHeight: 10.5, rise: 0.52, arc: { from: 0.588, to: 0.685 }, underside: 'slab' }),
    level(front, 'TrumperLower', 12, 0, { rows: 36, baseHeight: 0.6, rise: 0.27, arc: { from: 0.695, to: 0.865 } }),
    level(front, 'TrumperUpper', 12, 21, { rows: 30, baseHeight: 12.5, rise: 0.52, arc: { from: 0.695, to: 0.865 }, underside: 'slab' }),
    level(front, 'OReillyLower', 9, 0, { rows: 26, baseHeight: 0.6, rise: 0.27, arc: { from: 0.875, to: 1.02 } }),
    level(front, 'OReillyUpper', 9, 17, { rows: 18, baseHeight: 10.5, rise: 0.52, arc: { from: 0.875, to: 1.02 }, underside: 'slab' }),
  ],
  defaultFov: 60,
  obstacles: [],
}

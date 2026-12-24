import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Calculated: the ground is 159.7 × 131.3 m on the map.
const front: PlanSpec = { kind: 'ellipse', radiusX: 80.5, radiusZ: 66.2 }

export const lords: StadiumSpec = {
  id: 'lords',
  name: "Lord's Cricket Ground",
  country: 'United Kingdom',
  note: 'A simplified model. The seat count, the number of seats in the Compton and Edrich stands and the order of the stands are public; the ground is measured on a map, and rows, angles and levels are estimates checked against photos. The 2.5 m slope of the ground, the Media Centre, the roofs and the balconies of the Pavilion are left out. The real view from a seat may differ.',
  research: 'docs/venues/lords.md',
  sport: 'cricket',
  field: { length: 150, width: 122 }, // Estimated, the boundary rope about 5 m inside the edge of the ground
  goalLabels: { plusX: 'Nursery End', minusX: 'Pavilion End' },
  northTurn: 0.397, // Calculated: the ground points 53° east of north on the map
  lighting: {
    indoor: null,
    horizontalLux: 1700, // Estimated, borrowed from Michigan Stadium
    fixtureCount: null,
    lights: [ // Height confirmed, positions estimated
      { position: [80, 48, 75], weight: 1 },
      { position: [80, 48, -75], weight: 1 },
      { position: [-80, 48, 75], weight: 1 },
      { position: [-80, 48, -75], weight: 1 },
    ],
    note: 'No illuminance was found, so the brightness is borrowed from Michigan Stadium. The 48 m height of the floodlights is public, and their positions are estimates.',
  },
  tiers: [
    // One pair or trio of levels for each stand. Their ends follow the map, and rows are estimated to reach the confirmed seat counts.
    level(front, 'EdrichLower', 9, 0, { rows: 24, baseHeight: 0.6, rise: 0.25, arc: { from: 0.12, to: 0.235 } }),
    level(front, 'EdrichMiddle', 9, 16, { rows: 8, baseHeight: 9, rise: 0.4, arc: { from: 0.12, to: 0.235 }, underside: 'slab' }),
    level(front, 'EdrichUpper', 9, 20, { rows: 21, baseHeight: 15, rise: 0.52, arc: { from: 0.12, to: 0.235 }, underside: 'slab' }),
    level(front, 'ComptonLower', 9, 0, { rows: 24, baseHeight: 0.6, rise: 0.25, arc: { from: 0.265, to: 0.38 } }),
    level(front, 'ComptonMiddle', 9, 16, { rows: 8, baseHeight: 9, rise: 0.4, arc: { from: 0.265, to: 0.38 }, underside: 'slab' }),
    level(front, 'ComptonUpper', 9, 20, { rows: 21, baseHeight: 15, rise: 0.52, arc: { from: 0.265, to: 0.38 }, underside: 'slab' }),
    level(front, 'GrandLower', 14, 0, { rows: 21, baseHeight: 0.6, rise: 0.25, arc: { from: 0.4, to: 0.6 } }),
    level(front, 'GrandUpper', 14, 13, { rows: 15, baseHeight: 9.5, rise: 0.52, arc: { from: 0.4, to: 0.6 }, underside: 'slab' }),
    level(front, 'WarnerLower', 6, 0, { rows: 21, baseHeight: 0.6, rise: 0.25, arc: { from: 0.61, to: 0.695 } }),
    level(front, 'WarnerUpper', 6, 13, { rows: 13, baseHeight: 9.5, rise: 0.52, arc: { from: 0.61, to: 0.695 }, underside: 'slab' }),
    level(front, 'Pavilion', 7, 0, { rows: 16, baseHeight: 0.6, rise: 0.3, arc: { from: 0.705, to: 0.8 } }),
    level(front, 'AllenLower', 4, 0, { rows: 17, baseHeight: 0.6, rise: 0.25, arc: { from: 0.81, to: 0.86 } }),
    level(front, 'AllenUpper', 4, 11, { rows: 10, baseHeight: 8.5, rise: 0.52, arc: { from: 0.81, to: 0.86 }, underside: 'slab' }),
    level(front, 'TavernLower', 8, 0, { rows: 21, baseHeight: 0.6, rise: 0.25, arc: { from: 0.87, to: 0.98 } }),
    level(front, 'TavernUpper', 8, 13, { rows: 13, baseHeight: 9.5, rise: 0.52, arc: { from: 0.87, to: 0.98 }, underside: 'slab' }),
    level(front, 'MoundLower', 9, 0, { rows: 21, baseHeight: 0.6, rise: 0.25, arc: { from: 0.99, to: 1.11 } }),
    level(front, 'MoundUpper', 9, 14.5, { rows: 12, baseHeight: 10.5, rise: 0.52, arc: { from: 0.99, to: 1.11 }, underside: 'slab' }),
  ],
  defaultFov: 60,
  obstacles: [],
}

import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Calculated: the opening in the bowl is 159.1 × 119.8 m on the map.
const front: PlanSpec = { kind: 'ellipse', radiusX: 79.6, radiusZ: 59.9 }

export const maracana: StadiumSpec = {
  id: 'maracana',
  name: 'Maracanã',
  country: 'Brazil',
  note: 'A simplified model of the stadium since its 2013 rebuild. The seat count is public and the outlines of the bowl are measured on a map; rows and angles are estimates checked against photos. The roof, the boxes and the screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/maracana.md',
  sport: 'football',
  field: { length: 105, width: 68 }, // Confirmed
  goalLabels: { plusX: 'North goal', minusX: 'South goal' },
  northTurn: 0.336, // Calculated: the pitch points 31° east of north on the map
  southern: true,
  lighting: {
    indoor: null,
    horizontalLux: 1400, // Estimated, the same as Wembley
    fixtureCount: null,
    lights: [ // Estimated, under the edge of the roof
      { position: [42, 35, 38], weight: 1 },
      { position: [42, 35, -38], weight: 1 },
      { position: [-42, 35, 38], weight: 1 },
      { position: [-42, 35, -38], weight: 1 },
    ],
    note: 'No lighting figure was found. The brightness and the light positions under the roof are estimates.',
  },
  tiers: [
    // The two estimated blocks follow the ring of boxes in photos. Together they reach the confirmed seat count.
    level(front, 'Lower', 48, 0, { rows: 30, baseHeight: 1.5, rise: 0.27 }),
    level(front, 'Upper', 60, 26, { rows: 38, baseHeight: 11, rise: 0.46 }),
  ],
  defaultFov: 60,
  obstacles: [],
}

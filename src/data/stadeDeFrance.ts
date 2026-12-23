import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Calculated: the lower stand surrounds an area of 163.4 × 102.9 m on the map.
const front: PlanSpec = { kind: 'ellipse', radiusX: 81.7, radiusZ: 51.5 }

export const stadeDeFrance: StadiumSpec = {
  id: 'stade-de-france',
  name: 'Stade de France',
  country: 'France',
  note: 'A simplified model with the lower stand moved forward, as for rugby and football. The seat count, the 25,000 seats of the lower stand and the building height are public; the plan is measured on a map, and rows and angles are estimates. The roof and the screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/stade-de-france.md',
  sport: 'rugby',
  field: { length: 119, width: 70 }, // Confirmed length of the grass; 70 m is the widest pitch the laws allow
  goalLabels: { plusX: 'North posts', minusX: 'South posts' },
  northTurn: 0.219, // Calculated: the pitch points 11° west of north on the map
  lighting: {
    indoor: null,
    horizontalLux: 1400, // Estimated, the same as Wembley
    fixtureCount: 550,
    lights: [ // Estimated, under the edge of the roof
      { position: [45, 41, 42], weight: 1 },
      { position: [45, 41, -42], weight: 1 },
      { position: [-45, 41, 42], weight: 1 },
      { position: [-45, 41, -42], weight: 1 },
    ],
    note: 'The number of 550 lights is public. The brightness and the light positions under the roof are estimates.',
  },
  tiers: [
    // Rows are estimated so that the lower stand and the whole stadium reach their confirmed seat counts.
    level(front, 'Lower', 44, 0, { rows: 29, rowDepth: 0.78, baseHeight: 1.2, rise: 0.3 }),
    level(front, 'Middle', 52, 21, { rows: 25, baseHeight: 12.5, rise: 0.42, underside: 'slab' }),
    level(front, 'Upper', 60, 39, { rows: 23, baseHeight: 25.5, rise: 0.52, underside: 'slab' }),
  ],
  defaultFov: 60,
  obstacles: [],
}

import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Calculated: the opening in the bowl is 127.1 × 95.8 m on the map. The corner radius is an estimate.
const front: PlanSpec = { kind: 'roundedRect', halfX: 63.6, halfZ: 47.9, cornerRadius: 30 }

export const fnbStadium: StadiumSpec = {
  id: 'fnb-stadium',
  name: 'FNB Stadium',
  country: 'South Africa',
  note: 'A simplified model. The seat count is public and the outlines of the bowl are measured on a map; the three levels follow photos, and rows and angles are estimates. The roof, the suites and the screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/fnb-stadium.md',
  sport: 'football',
  field: { length: 105, width: 68 }, // Confirmed
  goalLabels: { plusX: 'North goal', minusX: 'South goal' },
  northTurn: 0.247, // Calculated: the pitch points 1° west of north on the map
  southern: true,
  lighting: {
    indoor: null,
    horizontalLux: 1400, // Estimated, the same as Wembley
    fixtureCount: null,
    lights: [ // Estimated, under the edge of the roof
      { position: [45, 52, 40], weight: 1 },
      { position: [45, 52, -40], weight: 1 },
      { position: [-45, 52, 40], weight: 1 },
      { position: [-45, 52, -40], weight: 1 },
    ],
    note: 'No lighting figure was found. The brightness and the light positions under the roof are estimates.',
  },
  tiers: [
    // Rows are estimated so that the levels together reach the confirmed seat count.
    level(front, 'Lower', 48, 0, { rows: 40, baseHeight: 1.5, rise: 0.33 }),
    level(front, 'Middle', 56, 31, { rows: 15, baseHeight: 18.5, rise: 0.45, underside: 'slab' }),
    level(front, 'Upper', 60, 40.5, { rows: 34, baseHeight: 28, rise: 0.52, underside: 'slab' }),
  ],
  defaultFov: 60,
  obstacles: [],
}

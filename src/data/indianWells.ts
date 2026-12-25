import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Calculated: the opening around the court is 45.7 × 32.6 m with cut corners on the map.
const front: PlanSpec = { kind: 'chamferedRect', halfX: 22.9, halfZ: 16.3, chamfer: 7 }

export const indianWells: StadiumSpec = {
  id: 'indian-wells',
  name: 'Indian Wells Tennis Garden, Stadium 1',
  country: 'United States',
  note: 'A simplified model. The seat count and the court are public; the opening around the court is measured on a map, the two levels follow photos, and rows, angles and distances are estimates. The suites, the awnings and the screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/indian-wells.md',
  sport: 'tennis',
  field: { length: 23.77, width: 10.97 }, // Confirmed, doubles court
  goalLabels: { plusX: 'North baseline', minusX: 'South baseline' },
  northTurn: 0.25, // Calculated: the court runs from north to south on the map
  lighting: {
    indoor: null,
    horizontalLux: 1700, // Estimated, borrowed from Michigan Stadium
    fixtureCount: null,
    lights: [ // Estimated, tall poles on the rim as in photos
      { position: [48, 32, 48], weight: 1 },
      { position: [48, 32, -48], weight: 1 },
      { position: [-48, 32, 48], weight: 1 },
      { position: [-48, 32, -48], weight: 1 },
    ],
    note: 'No illuminance was found, so the brightness is borrowed from Michigan Stadium. The light positions are estimates that follow photos.',
  },
  tiers: [
    // Rows are estimated so that both levels together reach the confirmed seat count.
    level(front, 'Lower', 32, 0, { rows: 27, baseHeight: 1.2, rise: 0.33 }),
    level(front, 'Upper', 40, 25, { rows: 11, baseHeight: 13.5, rise: 0.5 }),
  ],
  defaultFov: 60,
  obstacles: [],
}

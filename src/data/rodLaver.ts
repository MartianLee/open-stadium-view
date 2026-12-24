import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Estimated from photos: a wide margin around the court with round corners.
const front: PlanSpec = { kind: 'roundedRect', halfX: 22, halfZ: 13.5, cornerRadius: 10 }

export const rodLaver: StadiumSpec = {
  id: 'rod-laver-arena',
  name: 'Rod Laver Arena',
  country: 'Australia',
  note: 'A simplified model with the roof open. The seat count and the court are public; the two levels follow photos, and rows, angles and distances are estimates. The roof, the suites and the screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/rod-laver-arena.md',
  sport: 'tennis',
  field: { length: 23.77, width: 10.97 }, // Confirmed, doubles court
  goalLabels: { plusX: 'North baseline', minusX: 'South baseline' },
  northTurn: 0.273, // Calculated: the court points 8° east of north on the map
  southern: true,
  lighting: {
    indoor: null,
    horizontalLux: 1700, // Estimated, borrowed from Michigan Stadium
    fixtureCount: null,
    lights: [ // Estimated, below the roof as in photos
      { position: [28, 24, 20], weight: 1 },
      { position: [28, 24, -20], weight: 1 },
      { position: [-28, 24, 20], weight: 1 },
      { position: [-28, 24, -20], weight: 1 },
    ],
    note: 'No figure was found, so the brightness is borrowed from Michigan Stadium, and the lights hang around the opening in the roof as in photos.',
  },
  tiers: [
    // Rows are estimated so that both levels together reach the confirmed seat count.
    level(front, 'Lower', 32, 0, { rows: 26, baseHeight: 1.8, rise: 0.34 }),
    level(front, 'Upper', 36, 22, { rows: 12, baseHeight: 12.5, rise: 0.5 }),
  ],
  defaultFov: 60,
  obstacles: [],
}

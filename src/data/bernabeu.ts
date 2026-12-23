import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Estimated from photos: straight stands close to the pitch with tight corners.
const front: PlanSpec = { kind: 'roundedRect', halfX: 60, halfZ: 41, cornerRadius: 8 }

export const bernabeu: StadiumSpec = {
  id: 'bernabeu',
  name: 'Santiago Bernabéu',
  country: 'Spain',
  note: 'A simplified model of the stadium since its rebuild. The seat count is public and the outer outline is measured on a map; the levels follow photos, and rows, angles and distances are estimates. The roof, the boxes and the ring of screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/bernabeu.md',
  sport: 'football',
  field: { length: 105, width: 68 }, // Confirmed
  goalLabels: { plusX: 'North goal', minusX: 'South goal' },
  northTurn: 0.261, // Calculated: the pitch points 4° east of north on the map
  lighting: {
    indoor: null,
    horizontalLux: 1400, // Estimated, the same as Wembley
    fixtureCount: null,
    lights: [ // Estimated, under the edge of the roof
      { position: [38, 54, 30], weight: 1 },
      { position: [38, 54, -30], weight: 1 },
      { position: [-38, 54, 30], weight: 1 },
      { position: [-38, 54, -30], weight: 1 },
    ],
    note: 'No lighting figure was found. The brightness and the light positions under the roof are estimates.',
  },
  tiers: [
    // Five levels as in photos. Rows are estimated so that all levels together reach the confirmed seat count.
    level(front, 'Lower', 44, 0, { rows: 28, baseHeight: 1, rise: 0.33 }),
    level(front, 'First', 48, 20, { rows: 14, baseHeight: 13, rise: 0.48, underside: 'slab' }),
    level(front, 'Second', 48, 31, { rows: 14, baseHeight: 20.5, rise: 0.55, underside: 'slab' }),
    level(front, 'Third', 48, 39.5, { rows: 13, baseHeight: 30.3, rise: 0.6, underside: 'slab' }),
    level(front, 'Fourth', 48, 49.7, { rows: 12, baseHeight: 39, rise: 0.64, underside: 'slab' }),
  ],
  defaultFov: 60,
  obstacles: [],
}

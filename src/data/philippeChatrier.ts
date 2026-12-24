import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Calculated: the clay is 41.4 × 20.7 m on the map. The corner radius is an estimate.
const front: PlanSpec = { kind: 'roundedRect', halfX: 21.5, halfZ: 11.5, cornerRadius: 2.5 }

export const philippeChatrier: StadiumSpec = {
  id: 'court-philippe-chatrier',
  name: 'Court Philippe-Chatrier',
  country: 'France',
  note: 'A simplified model with the roof open. The seat count and the height of the building are public; the size of the clay is measured on a map, and rows, angles and the two levels are estimates checked against a photo. The roof, the boxes and the screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/court-philippe-chatrier.md',
  sport: 'tennis',
  field: { length: 23.77, width: 10.97 }, // Confirmed, doubles court
  courtSurface: 'clay',
  goalLabels: { plusX: 'North baseline', minusX: 'South baseline' },
  northTurn: 0.309, // Calculated: the court points 21° east of north on the map
  lighting: {
    indoor: null,
    horizontalLux: 1700, // Estimated, borrowed from Michigan Stadium
    fixtureCount: null,
    lights: [ // Estimated, on the edge of the roof as in a photo
      { position: [34, 25, 28], weight: 1 },
      { position: [34, 25, -28], weight: 1 },
      { position: [-34, 25, 28], weight: 1 },
      { position: [-34, 25, -28], weight: 1 },
    ],
    note: 'No figure was found, so the brightness is borrowed from Michigan Stadium, and the lights are on the edge of the roof as in a photo.',
  },
  tiers: [
    // Rows are estimated so that both levels together reach the confirmed seat count.
    level(front, 'Lower', 28, 0, { rows: 29, baseHeight: 1.2, rise: 0.36 }),
    level(front, 'Upper', 32, 24, { rows: 10, baseHeight: 15.5, rise: 0.55 }),
  ],
  defaultFov: 60,
  obstacles: [],
}

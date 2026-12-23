import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Calculated: the stands surround a circle of 144 m on the map.
const front: PlanSpec = { kind: 'ellipse', radiusX: 72, radiusZ: 71.6 }

export const edenGardens: StadiumSpec = {
  id: 'eden-gardens',
  name: 'Eden Gardens',
  country: 'India',
  note: 'A simplified model. The seat count and the distance to the boundary at the sides are public; the plan is measured on a map, and rows, angles and the extent of the upper level are estimates checked against photos. The roofs, the clubhouse and the screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/eden-gardens.md',
  sport: 'cricket',
  field: { length: 134, width: 134 }, // 67 m to the sides is confirmed. The length is an estimate, because the published 77 m does not fit inside the stands on the map
  goalLabels: { plusX: 'High Court end', minusX: 'Pavilion end' },
  northTurn: 0.25, // Estimated; the wickets run roughly north to south
  lighting: {
    indoor: null,
    horizontalLux: 1700, // Estimated, borrowed from Michigan Stadium
    fixtureCount: null,
    lights: [ // Estimated, four towers as in photos
      { position: [88, 55, 88], weight: 1 },
      { position: [88, 55, -88], weight: 1 },
      { position: [-88, 55, 88], weight: 1 },
      { position: [-88, 55, -88], weight: 1 },
    ],
    note: 'Photos show four light towers. Their height and position and the brightness are estimates.',
  },
  tiers: [
    // Rows are estimated so that both levels together reach the confirmed seat count.
    level(front, 'Lower', 48, 0, { rows: 41, baseHeight: 1.5, rise: 0.34 }),
    // Estimated from photos, which show open sky above the lower level beside the screens.
    level(front, 'Upper', 40, 26.5, { rows: 30, baseHeight: 17.5, rise: 0.5, arc: { from: 0.36, to: 1.14 }, underside: 'slab' }),
  ],
  defaultFov: 60,
  obstacles: [],
}

import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Estimated from the map, where the north stand is farther from the pitch than the south stand. The oval for cricket lies between them.
const south: PlanSpec = { kind: 'roundedRect', halfX: 68, halfZ: 45, cornerRadius: 16 }
const north: PlanSpec = { kind: 'roundedRect', halfX: 68, halfZ: 60, cornerRadius: 24 }

export const edenPark: StadiumSpec = {
  id: 'eden-park',
  name: 'Eden Park',
  country: 'New Zealand',
  note: 'A simplified model for rugby without the temporary seats. The seat count and the size of the south and east stands are public; the pitch and the place of the stands are measured on a map, and rows, angles and distances are estimates checked against photos. The roofs and the screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/eden-park.md',
  sport: 'rugby',
  field: { length: 120, width: 71 }, // Calculated from the map with both in-goal areas
  goalLabels: { plusX: 'East posts', minusX: 'West posts' },
  northTurn: 0.54, // Calculated: the pitch points 14° south of east on the map
  southern: true,
  lighting: {
    indoor: null,
    horizontalLux: 1400, // Estimated, the UEFA minimum average for the top stadium category
    fixtureCount: null,
    lights: [ // Estimated
      { position: [60, 45, 65], weight: 1 },
      { position: [60, 45, -65], weight: 1 },
      { position: [-60, 45, 65], weight: 1 },
      { position: [-60, 45, -65], weight: 1 },
    ],
    note: 'No figure was found, so the brightness is the UEFA minimum for the top stadium category. The light positions are estimates.',
  },
  tiers: [
    // Rows are estimated so that each stand reaches its published size, and all together the confirmed seat count.
    level(south, 'SouthLower', 20, 0, { rows: 30, baseHeight: 0.8, rise: 0.3, arc: { from: -0.17, to: 0.17 } }),
    level(south, 'SouthMiddle', 20, 21, { rows: 12, baseHeight: 12.5, rise: 0.45, arc: { from: -0.17, to: 0.17 }, underside: 'slab' }),
    level(south, 'SouthUpper', 20, 28, { rows: 22, baseHeight: 21, rise: 0.55, arc: { from: -0.17, to: 0.17 }, underside: 'slab' }),
    level(south, 'EastLower', 10, 0, { rows: 33, baseHeight: 0.8, rise: 0.32, arc: { from: 0.175, to: 0.32 } }),
    level(south, 'EastUpper', 10, 20, { rows: 28, baseHeight: 12.6, rise: 0.5, arc: { from: 0.175, to: 0.32 }, underside: 'slab' }),
    level(north, 'NorthLower', 18, 0, { rows: 25, baseHeight: 0.8, rise: 0.32, arc: { from: 0.34, to: 0.66 } }),
    level(north, 'NorthUpper', 18, 14, { rows: 24, baseHeight: 11.5, rise: 0.5, arc: { from: 0.34, to: 0.66 }, underside: 'slab' }),
    level(south, 'West', 8, 5, { rows: 28, baseHeight: 0.8, rise: 0.4, arc: { from: 0.675, to: 0.825 } }),
  ],
  defaultFov: 60,
  obstacles: [],
}

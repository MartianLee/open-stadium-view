import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Estimated from photos: a margin of about 9 m around the grass.
const front: PlanSpec = { kind: 'roundedRect', halfX: 70, halfZ: 44, cornerRadius: 22 }
const seats = { rowDepth: 0.76, seating: { kind: 'pitch' as const, pitch: 0.48 } } // Estimated

export const twickenham: StadiumSpec = {
  id: 'twickenham',
  name: 'Twickenham (Allianz Stadium)',
  country: 'United Kingdom',
  note: 'A simplified model. The seat count is public and the pitch is measured on a map; the three levels follow photos, and rows, angles and distances are estimates. The roof, the boxes and the screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/twickenham.md',
  sport: 'rugby',
  field: { length: 119, width: 70 }, // Calculated from the map with both in-goal areas
  goalLabels: { plusX: 'North posts', minusX: 'South posts' },
  northTurn: 0.154, // Calculated: the pitch points 35° west of north on the map
  lighting: {
    indoor: null,
    horizontalLux: 1400, // Estimated, the UEFA minimum average for the top stadium category
    fixtureCount: null,
    lights: [ // Estimated, along the edge of the roof
      { position: [48, 42, 44], weight: 1 },
      { position: [48, 42, -44], weight: 1 },
      { position: [-48, 42, 44], weight: 1 },
      { position: [-48, 42, -44], weight: 1 },
    ],
    note: 'No figure was found, so the brightness is the UEFA minimum for the top stadium category. The light positions are estimates.',
  },
  tiers: [
    // Rows are estimated so that all three levels together reach the confirmed seat count.
    level(front, 'Lower', 48, 0, { ...seats, rows: 34, baseHeight: 1, rise: 0.3 }),
    level(front, 'Middle', 48, 24.5, { ...seats, rows: 17, baseHeight: 13.5, rise: 0.44, underside: 'slab' }),
    level(front, 'Upper', 48, 34, { ...seats, rows: 25, baseHeight: 24, rise: 0.52, underside: 'slab' }),
  ],
  defaultFov: 60,
  obstacles: [],
}

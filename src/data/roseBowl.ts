import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Calculated: the opening in the bowl is 140.1 × 98.8 m on the map.
const front: PlanSpec = { kind: 'ellipse', radiusX: 70, radiusZ: 49.4 }
const bench = { kind: 'pitch' as const, pitch: 0.457 } // Estimated, 18 in per person on a bench

export const roseBowl: StadiumSpec = {
  id: 'rose-bowl',
  name: 'Rose Bowl',
  country: 'United States',
  note: 'A simplified model. The seat count, the field and the club seats of the pavilion are public; the opening of the bowl is measured on a map, and rows, angles and the pavilion are estimates checked against photos. The suites, the press box and the video boards are left out. The real view from a seat may differ.',
  research: 'docs/venues/rose-bowl.md',
  sport: 'americanFootball',
  field: { length: 109.728, width: 48.768 }, // Confirmed, 360 × 160 ft with both end zones
  goalLabels: { plusX: 'North goal', minusX: 'South goal' },
  northTurn: 0.23, // Calculated: the field points 7° west of north on the map
  lighting: {
    indoor: null,
    horizontalLux: 1700, // Estimated, borrowed from Michigan Stadium
    fixtureCount: null,
    lights: [ // Estimated, on the rim
      { position: [60, 40, 115], weight: 1 },
      { position: [60, 40, -115], weight: 1 },
      { position: [-60, 40, 115], weight: 1 },
      { position: [-60, 40, -115], weight: 1 },
    ],
    note: 'No illuminance was found, so the brightness is borrowed from Michigan Stadium. The light positions are estimates that follow photos.',
  },
  tiers: [
    // Rows are estimated so that the bowl and the pavilion together reach the confirmed seat count.
    level(front, 'Bowl', 48, 0, { rows: 75, rowDepth: 0.76, baseHeight: 1, rise: 0.29, seating: bench }),
    // The 1,200 club seats are confirmed. -Z is west.
    level(front, 'Pavilion', 12, 58, { rows: 6, baseHeight: 26, rise: 0.5, arc: { from: 0.428, to: 0.572 } }),
  ],
  defaultFov: 60,
  obstacles: [],
}

import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Calculated: the opening in the bowl is 128.5 × 76.1 m on the map at its widest. The corner radius is an estimate.
const front: PlanSpec = { kind: 'roundedRect', halfX: 63.5, halfZ: 37.5, cornerRadius: 20 }

export const arrowhead: StadiumSpec = {
  id: 'arrowhead-stadium',
  name: 'Arrowhead Stadium',
  country: 'United States',
  note: 'A simplified model. The seat count and the field are public; the opening of the bowl is measured on a map, the levels follow photos, and rows, angles and distances are estimates. The upper deck really rises in a smooth curve toward the sides. The suites and the video boards are left out. The real view from a seat may differ.',
  research: 'docs/venues/arrowhead-stadium.md',
  sport: 'americanFootball',
  field: { length: 109.728, width: 48.768 }, // Confirmed, 360 × 160 ft with both end zones
  goalLabels: { plusX: 'Northwest goal', minusX: 'Southeast goal' },
  northTurn: 0.131, // Calculated: the field points 43° west of north on the map
  lighting: {
    indoor: null,
    horizontalLux: 1700, // Estimated, borrowed from Michigan Stadium
    fixtureCount: null,
    lights: [ // Estimated, banks above both sides as in photos
      { position: [45, 52, 100], weight: 1 },
      { position: [45, 52, -100], weight: 1 },
      { position: [-45, 52, 100], weight: 1 },
      { position: [-45, 52, -100], weight: 1 },
    ],
    note: 'No illuminance was found, so the brightness is borrowed from Michigan Stadium. The light positions are estimates that follow photos.',
  },
  tiers: [
    // Rows are estimated so that all levels together reach the confirmed seat count.
    level(front, 'Lower', 48, 0, { rows: 40, baseHeight: 1.2, rise: 0.32 }),
    level(front, 'Club', 48, 32, { rows: 10, baseHeight: 16, rise: 0.42 }),
    level(front, 'Upper', 48, 38, { rows: 22, baseHeight: 23.5, rise: 0.58, underside: 'slab' }),
    // The upper deck goes higher along both sides. +Z is northeast.
    level(front, 'NorthTop', 14, 55.6, { rows: 12, baseHeight: 36.26, rise: 0.58, arc: { from: -0.12, to: 0.12 } }),
    level(front, 'SouthTop', 14, 55.6, { rows: 12, baseHeight: 36.26, rise: 0.58, arc: { from: 0.38, to: 0.62 } }),
  ],
  defaultFov: 60,
  obstacles: [],
}

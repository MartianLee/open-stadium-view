import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Calculated: the opening in the bowl is 137.9 × 78.7 m on the map. The corner radius is an estimate.
const front: PlanSpec = { kind: 'roundedRect', halfX: 69, halfZ: 39.4, cornerRadius: 26 }
const bench = { kind: 'pitch' as const, pitch: 0.457 } // Estimated, 18 in per person on a bench
const south = { arc: { from: 0.63, to: 0.87 }, underside: 'slab' as const }

export const lambeauField: StadiumSpec = {
  id: 'lambeau-field',
  name: 'Lambeau Field',
  country: 'United States',
  note: 'A simplified model. The seat count, the field and the 7,000 seats added above the south end are public; the opening of the bowl is measured on a map, and rows, angles and the upper levels are estimates checked against photos. The suites and the video boards are left out. The real view from a seat may differ.',
  research: 'docs/venues/lambeau-field.md',
  sport: 'americanFootball',
  field: { length: 109.728, width: 48.768 }, // Confirmed, 360 × 160 ft with both end zones
  goalLabels: { plusX: 'North goal', minusX: 'South goal' },
  northTurn: 0.25, // Confirmed that the field runs from north to south
  lighting: {
    indoor: null,
    horizontalLux: 1700, // Estimated, borrowed from Michigan Stadium
    fixtureCount: null,
    lights: [ // Estimated, banks above both sides as in photos
      { position: [45, 45, 95], weight: 1 },
      { position: [45, 45, -95], weight: 1 },
      { position: [-45, 45, 95], weight: 1 },
      { position: [-45, 45, -95], weight: 1 },
    ],
    note: 'No illuminance was found, so the brightness is borrowed from Michigan Stadium. The light positions are estimates that follow photos.',
  },
  tiers: [
    level(front, 'Bowl', 44, 0, { rows: 57, rowDepth: 0.76, baseHeight: 1.2, rise: 0.3, seating: bench }),
    // Estimated: club seats and boxes behind the bowl on the other three sides.
    level(front, 'Club', 36, 44.5, { rows: 10, baseHeight: 20.5, rise: 0.5, arc: { from: -0.13, to: 0.63 } }),
    level(front, 'Terrace', 36, 47.5, { rows: 7, baseHeight: 29.5, rise: 0.55, arc: { from: -0.13, to: 0.63 }, underside: 'slab' }),
    // Four levels above the south end, as in photos, with about 7,000 seats together.
    level(front, 'SouthA', 14, 44.5, { ...south, rows: 4, baseHeight: 20.5, rise: 0.5, underside: 'ground' }),
    level(front, 'SouthB', 14, 46, { ...south, rows: 3, baseHeight: 26, rise: 0.55 }),
    level(front, 'SouthC', 14, 47.5, { ...south, rows: 3, baseHeight: 31.5, rise: 0.6 }),
    level(front, 'SouthD', 14, 49, { ...south, rows: 13, baseHeight: 37, rise: 0.62 }),
  ],
  defaultFov: 60,
  obstacles: [],
}

import type { PlanSpec, StadiumSpec } from '../domain/types'
import { level } from './level'

// Estimated from photos and the map: straight stands close to the pitch.
const front: PlanSpec = { kind: 'roundedRect', halfX: 58, halfZ: 40.5, cornerRadius: 6 }
const seats = { rowDepth: 0.76, sectionFill: 0.92, seating: { kind: 'pitch' as const, pitch: 0.47 } } // Estimated

export const oldTrafford: StadiumSpec = {
  id: 'old-trafford',
  name: 'Old Trafford',
  country: 'United Kingdom',
  note: 'A simplified model. The seat count, the pitch and the number of levels in each stand are public; rows, angles and distances are estimates that follow photos and a map. The roof, the executive boxes and the screens are left out. The real view from a seat may differ.',
  research: 'docs/venues/old-trafford.md',
  sport: 'football',
  field: { length: 105, width: 68 }, // Confirmed
  goalLabels: { plusX: 'East goal', minusX: 'West goal' },
  northTurn: 0.446, // Calculated: the pitch points 70° east of north on the map
  lighting: {
    indoor: null,
    horizontalLux: 1400, // Estimated, the UEFA minimum average for the top stadium category
    fixtureCount: null,
    lights: [ // Estimated, along the edge of the roof
      { position: [48, 38, 38], weight: 1 },
      { position: [48, 38, -38], weight: 1 },
      { position: [-48, 38, 38], weight: 1 },
      { position: [-48, 38, -38], weight: 1 },
    ],
    note: 'No figure was found, so the brightness is the UEFA minimum for the top stadium category. The light positions are estimates.',
  },
  tiers: [
    // Rows are estimated so that all stands together reach the confirmed seat count. +Z is south.
    level(front, 'Lower', 56, 0, { ...seats, rows: 46, baseHeight: 0.8, rise: 0.36 }),
    level(front, 'Second', 40, 29, { ...seats, rows: 28, baseHeight: 18.5, rise: 0.55, arc: { from: 0.17, to: 0.83 }, underside: 'slab' }),
    level(front, 'NorthThird', 18, 43, { ...seats, rows: 26, baseHeight: 34, rise: 0.62, arc: { from: 0.37, to: 0.63 }, underside: 'slab' }),
  ],
  defaultFov: 60,
  obstacles: [],
}
